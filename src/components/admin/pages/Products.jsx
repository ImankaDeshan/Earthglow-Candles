import { useState, useEffect } from 'react'
import { FiPlus, FiEdit, FiTrash2, FiSearch, FiTag, FiLayers, FiX, FiClock, FiMaximize2, FiImage, FiStar, FiUpload } from 'react-icons/fi'
import PageHeader from '../../components/Pageheader.jsx'
import StatusBadge from '../../components/Statusbadge.jsx'
import { getProducts, createProduct, updateProduct, deleteProduct, getCategories } from '../../../services/productService.js'
import { formatLKR } from '../../Utility/Formatcurrency.js'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { storage } from '../../../firebase/firebase.js'
import './Products.css'

const INITIAL_FORM = {
    name: '',
    description: '',
    shortdescription: '',
    itemCode: '',
    tag: '',
    category: '',
    price: '',
    availableSizes: [],
    featured: false,
    image: '',
    images: [],
    size: '',
    burningTime: '',
    stockStatus: 'In Stock'
}

function AdminProductsPage() {
    // Data State
    const [products, setProducts] = useState([])
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)

    // Filter/Search State
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('')
    const [selectedStock, setSelectedStock] = useState('')

    // Modal Form State
    const [modalOpen, setModalOpen] = useState(false)
    const [formData, setFormData] = useState(INITIAL_FORM)
    const [isEditing, setIsEditing] = useState(false)
    const [activeId, setActiveId] = useState(null)
    const [validationError, setValidationError] = useState('')

    // Delete Warning State
    const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
    const [productToDelete, setProductToDelete] = useState(null)

    // Form file uploads state
    const [mainImageFile, setMainImageFile] = useState(null)
    const [secondaryImageFiles, setSecondaryImageFiles] = useState([])
    const [isUploading, setIsUploading] = useState(false)

    // Load data from Firestore
    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        setLoading(true)
        try {
            const fetchedProducts = await getProducts()
            setProducts(fetchedProducts)

            const fetchedCategories = await getCategories()
            if (fetchedCategories && fetchedCategories.length > 0) {
                // Map names
                setCategories(fetchedCategories.map((c) => c.name || c.id))
            } else {
                // Fallbacks if Firestore collection is empty
                setCategories(['Natural Pot Candles', 'Jar Candles', 'Mold Candles', 'Birthday Gifts'])
            }
        } catch (error) {
            console.error('Error fetching admin products/categories:', error)
        } finally {
            setLoading(false)
        }
    }

    // Filter products locally
    const filteredProducts = products.filter((p) => {
        const matchesSearch =
            (p.name?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
            (p.itemCode?.toLowerCase() || '').includes(searchQuery.toLowerCase())
        const matchesCategory = selectedCategory === '' || p.category === selectedCategory
        const matchesStock = selectedStock === '' || p.stockStatus === selectedStock
        return matchesSearch && matchesCategory && matchesStock
    })

    // Open Modal for Add
    const handleAddClick = () => {
        setIsEditing(false)
        setActiveId(null)
        setFormData({
            ...INITIAL_FORM,
            category: categories[0] || ''
        })
        setMainImageFile(null)
        setSecondaryImageFiles([])
        setValidationError('')
        setModalOpen(true)
    }

    // Open Modal for Edit
    const handleEditClick = (product) => {
        setIsEditing(true)
        setActiveId(product.id)
        setFormData({
            name: product.name || '',
            description: product.description || '',
            shortdescription: product.shortdescription || '',
            itemCode: product.itemCode || '',
            tag: product.tag || '',
            category: product.category || '',
            price: product.price || '',
            availableSizes: product.availableSizes || [],
            featured: !!product.featured,
            image: product.image || '',
            images: product.images || [],
            size: product.size || '',
            burningTime: product.burningTime || '',
            stockStatus: product.stockStatus || 'In Stock'
        })
        setMainImageFile(null)
        setSecondaryImageFiles([])
        setValidationError('')
        setModalOpen(true)
    }

    // Close Modal
    const handleCloseModal = () => {
        setModalOpen(false)
        setFormData(INITIAL_FORM)
        setValidationError('')
    }

    // Form inputs change
    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }))
    }

    // Available Sizes Selection change
    const handleSizeCheckboxChange = (size) => {
        setFormData((prev) => {
            const sizes = [...prev.availableSizes]
            if (sizes.includes(size)) {
                return { ...prev, availableSizes: sizes.filter((s) => s !== size) }
            } else {
                return { ...prev, availableSizes: [...sizes, size] }
            }
        })
    }

    // Remove existing secondary image from array (URLs from Firebase Storage)
    const handleRemoveExistingSecondaryImage = (index) => {
        setFormData((prev) => ({
            ...prev,
            images: prev.images.filter((_, i) => i !== index)
        }))
    }

    // Remove newly selected secondary image file
    const handleRemoveNewSecondaryImage = (index) => {
        setSecondaryImageFiles((prev) => prev.filter((_, i) => i !== index))
    }

    // Handle secondary image file inputs
    const handleSecondaryFilesChange = (e) => {
        if (e.target.files) {
            const filesArray = Array.from(e.target.files)
            const currentCount = (formData.images?.length || 0) + secondaryImageFiles.length
            const allowedCount = 4 - currentCount
            if (filesArray.length > allowedCount) {
                alert(`You can only add up to 4 secondary images. You have already added ${currentCount} and tried to add ${filesArray.length}.`)
            }
            const filesToAdd = filesArray.slice(0, allowedCount)
            setSecondaryImageFiles((prev) => [...prev, ...filesToAdd])
        }
    }

    // Submit form
    const handleFormSubmit = async (e) => {
        e.preventDefault()
        setValidationError('')

        // Simple validation
        if (!formData.name.trim() || !formData.itemCode.trim() || !formData.price) {
            setValidationError('Please fill in Name, Item Code, and Price.')
            return
        }

        if (!isEditing && !mainImageFile) {
            setValidationError('Main image is required.')
            return
        }

        const priceNumber = parseFloat(formData.price)
        if (isNaN(priceNumber)) {
            setValidationError('Price must be a valid decimal number.')
            return
        }

        const burningTimeInt = parseInt(formData.burningTime, 10)
        const burningTimeVal = isNaN(burningTimeInt) ? '' : burningTimeInt

        setIsUploading(true)

        try {
            let finalMainImageUrl = formData.image
            let finalSecondaryImageUrls = [...(formData.images || [])]
            const folderName = formData.name.trim()

            // 1. Upload Main Image to Firebase Storage
            if (mainImageFile) {
                const extension = mainImageFile.name.split('.').pop() || 'jpg'
                const storagePath = `Product/${folderName}/main.${extension}`
                const imageRef = ref(storage, storagePath)
                const uploadResult = await uploadBytes(imageRef, mainImageFile)
                finalMainImageUrl = await getDownloadURL(uploadResult.ref)
            }

            // 2. Upload Secondary Images to Firebase Storage
            if (secondaryImageFiles.length > 0) {
                const existingCount = finalSecondaryImageUrls.length
                const uploadPromises = secondaryImageFiles.map(async (file, idx) => {
                    const extension = file.name.split('.').pop() || 'jpg'
                    const fileIndex = existingCount + idx + 1
                    const storagePath = `Product/${folderName}/image${fileIndex}.${extension}`
                    const imageRef = ref(storage, storagePath)
                    const uploadResult = await uploadBytes(imageRef, file)
                    return await getDownloadURL(uploadResult.ref)
                })
                const uploadedUrls = await Promise.all(uploadPromises)
                finalSecondaryImageUrls = [...finalSecondaryImageUrls, ...uploadedUrls]
            }

            // 3. Save Payload to Firestore
            const payload = {
                ...formData,
                price: priceNumber,
                burningTime: burningTimeVal,
                image: finalMainImageUrl,
                images: finalSecondaryImageUrls
            }

            if (isEditing) {
                await updateProduct(activeId, payload)
            } else {
                await createProduct(payload)
            }
            handleCloseModal()
            fetchData() // reload list
        } catch (error) {
            console.error('Error saving product:', error)
            setValidationError('An error occurred while uploading images or saving details. Please try again.')
        } finally {
            setIsUploading(false)
        }
    }

    // Delete Trigger Click
    const handleDeleteClick = (product) => {
        setProductToDelete(product)
        setDeleteConfirmOpen(true)
    }

    // Confirm Delete
    const handleConfirmDelete = async () => {
        if (!productToDelete) return
        try {
            await deleteProduct(productToDelete.id)
            setDeleteConfirmOpen(false)
            setProductToDelete(null)
            fetchData() // reload list
        } catch (error) {
            console.error('Error deleting product:', error)
        }
    }

    return (
        <div className="admin-products-page">
            <PageHeader
                title="Product Catalog"
                subtitle="View, search, and perform CRUD operations on your Firestore products."
                action={
                    <button type="button" className="admin-btn admin-btn--primary" onClick={handleAddClick}>
                        <FiPlus size={16} />
                        Add Product
                    </button>
                }
            />

            {/* Filter Toolbar */}
            <div className="admin-products__toolbar">
                <div className="admin-products__search-box">
                    <FiSearch className="admin-products__search-icon" size={16} />
                    <input
                        type="text"
                        placeholder="Search by name or item code..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <div className="admin-products__filter-select">
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="">All Categories</option>
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="admin-products__filter-select">
                    <select
                        value={selectedStock}
                        onChange={(e) => setSelectedStock(e.target.value)}
                    >
                        <option value="">All Stock Status</option>
                        <option value="In Stock">In Stock</option>
                        <option value="Out of Stock">Out of Stock</option>
                    </select>
                </div>
            </div>

            {loading ? (
                <div className="admin-products__loader">
                    <div className="admin-products__spinner"></div>
                    <span>Loading products from database...</span>
                </div>
            ) : filteredProducts.length === 0 ? (
                <div className="admin-products__empty">
                    <h4>No Products Found</h4>
                    <p>Try refining your search query, selecting another category, or add a new product to list.</p>
                </div>
            ) : (
                <div className="admin-products__grid">
                    {filteredProducts.map((product) => (
                        <div key={product.id} className="admin-product-card">
                            {/* Card Media Header */}
                            <div className="admin-product-card__media">
                                {product.tag && (
                                    <span className="admin-product-card__tag">
                                        <FiTag size={10} style={{ marginRight: '4px' }} />
                                        {product.tag}
                                    </span>
                                )}
                                {product.featured && (
                                    <span className="admin-product-card__featured-badge" title="Featured Product">
                                        <FiStar size={12} fill="currentColor" />
                                    </span>
                                )}
                                {product.image ? (
                                    <img src={product.image} alt={product.name} className="admin-product-card__img" />
                                ) : (
                                    <div className="admin-product-card__placeholder">
                                        <FiImage size={32} />
                                    </div>
                                )}
                            </div>

                            {/* Card Body */}
                            <div className="admin-product-card__body">
                                <div className="admin-product-card__header">
                                    <h3 className="admin-product-card__name">{product.name}</h3>
                                    <span className="admin-product-card__code">{product.itemCode}</span>
                                </div>

                                <div className="admin-product-card__category">
                                    <FiLayers size={12} style={{ marginRight: '6px' }} />
                                    {product.category || 'Uncategorized'}
                                </div>

                                <div className="admin-product-card__price">
                                    {formatLKR(product.price || 0)}
                                </div>

                                <div className="admin-product-card__details">
                                    {product.burningTime && (
                                        <div className="admin-product-card__detail-item">
                                            <FiClock size={12} />
                                            <span>{product.burningTime} h</span>
                                        </div>
                                    )}
                                    {product.size && (
                                        <div className="admin-product-card__detail-item">
                                            <FiMaximize2 size={12} />
                                            <span>{product.size}</span>
                                        </div>
                                    )}
                                </div>

                                {/* Available Sizes Chips */}
                                {product.availableSizes && product.availableSizes.length > 0 && (
                                    <div className="admin-product-card__sizes">
                                        {product.availableSizes.map((size) => (
                                            <span key={size} className="admin-product-card__size-chip">
                                                {size}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                {/* Stock Status and Actions */}
                                <div className="admin-product-card__footer">
                                    <StatusBadge status={product.stockStatus || 'In Stock'} />
                                    <div className="admin-product-card__actions">
                                        <button
                                            type="button"
                                            className="admin-action-btn admin-action-btn--edit"
                                            title="Edit Product"
                                            onClick={() => handleEditClick(product)}
                                        >
                                            <FiEdit size={14} />
                                        </button>
                                        <button
                                            type="button"
                                            className="admin-action-btn admin-action-btn--delete"
                                            title="Delete Product"
                                            onClick={() => handleDeleteClick(product)}
                                        >
                                            <FiTrash2 size={14} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal Dialog Form */}
            {modalOpen && (
                <div className="admin-modal-overlay">
                    <div className="admin-modal" role="dialog" aria-modal="true">
                        <div className="admin-modal__header">
                            <h2>{isEditing ? 'Edit Product' : 'Add New Product'}</h2>
                            <button type="button" className="admin-modal__close-btn" onClick={handleCloseModal}>
                                <FiX size={18} />
                            </button>
                        </div>

                        <form className="admin-modal__form" onSubmit={handleFormSubmit}>
                            {validationError && (
                                <div className="admin-modal__error-alert">
                                    {validationError}
                                </div>
                            )}

                            <div className="admin-modal__scrollable">
                                <div className="admin-form-group">
                                    <label>Product Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="e.g. Amber Woods Pot Candle"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="admin-form-row">
                                    <div className="admin-form-group">
                                        <label>Item Code *</label>
                                        <input
                                            type="text"
                                            name="itemCode"
                                            placeholder="e.g. EG-AMBER-01"
                                            value={formData.itemCode}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                    <div className="admin-form-group">
                                        <label>Tag</label>
                                        <input
                                            type="text"
                                            name="tag"
                                            placeholder="e.g. Bestseller, New"
                                            value={formData.tag}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>

                                <div className="admin-form-group">
                                    <label>Description</label>
                                    <textarea
                                        name="description"
                                        rows="3"
                                        placeholder="Brief description of the aroma, materials, etc..."
                                        value={formData.description}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="admin-form-group">
                                    <label>Short Description</label>
                                    <input
                                        type="text"
                                        name="shortdescription"
                                        placeholder="Brief one-line summary..."
                                        value={formData.shortdescription}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="admin-form-row">
                                    <div className="admin-form-group">
                                        <label>Category *</label>
                                        <select
                                            name="category"
                                            value={formData.category}
                                            onChange={handleInputChange}
                                            required
                                        >
                                            {categories.map((cat) => (
                                                <option key={cat} value={cat}>
                                                    {cat}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="admin-form-group">
                                        <label>Price (LKR) *</label>
                                        <div className="admin-input-prefix-wrapper">
                                            <span className="admin-input-prefix">Rs.</span>
                                            <input
                                                type="number"
                                                step="0.01"
                                                name="price"
                                                placeholder="0.00"
                                                value={formData.price}
                                                onChange={handleInputChange}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="admin-form-row">
                                    <div className="admin-form-group">
                                        <label>Size / Dimensions</label>
                                        <input
                                            type="text"
                                            name="size"
                                            placeholder="e.g. 100mm * 80mm * 90mm"
                                            value={formData.size}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    <div className="admin-form-group">
                                        <label>Burning Time (hours)</label>
                                        <input
                                            type="number"
                                            name="burningTime"
                                            placeholder="e.g. 10"
                                            value={formData.burningTime}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>

                                <div className="admin-form-row">
                                    <div className="admin-form-group">
                                        <label>Stock Status</label>
                                        <select
                                            name="stockStatus"
                                            value={formData.stockStatus}
                                            onChange={handleInputChange}
                                        >
                                            <option value="In Stock">In Stock</option>
                                            <option value="Out of Stock">Out of Stock</option>
                                        </select>
                                    </div>
                                    <div className="admin-form-group admin-form-group--checkbox">
                                        <label className="admin-checkbox-label">
                                            <input
                                                type="checkbox"
                                                name="featured"
                                                checked={formData.featured}
                                                onChange={handleInputChange}
                                            />
                                            Featured Product (Homepage list)
                                        </label>
                                    </div>
                                </div>

                                <div className="admin-form-group">
                                    <label>Available Sizes</label>
                                    <div className="admin-checkbox-row">
                                        {['Small', 'Medium', 'Large', 'Free Size'].map((sz) => (
                                            <label key={sz} className="admin-checkbox-label">
                                                <input
                                                    type="checkbox"
                                                    checked={formData.availableSizes.includes(sz)}
                                                    onChange={() => handleSizeCheckboxChange(sz)}
                                                />
                                                {sz}
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Images Section */}
                                <div className="admin-form-group">
                                    <label>Main Image *</label>
                                    <div className="admin-file-input-wrapper">
                                        <label className="admin-file-upload-btn">
                                            <FiUpload size={14} style={{ marginRight: '8px' }} />
                                            Choose Main Image
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) => {
                                                    if (e.target.files && e.target.files[0]) {
                                                        setMainImageFile(e.target.files[0])
                                                    }
                                                }}
                                                required={!isEditing && !formData.image}
                                                style={{ display: 'none' }}
                                            />
                                        </label>
                                    </div>
                                    {mainImageFile && (
                                        <div className="admin-form-image-preview">
                                            <img src={URL.createObjectURL(mainImageFile)} alt="New Main Preview" />
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
                                                <span style={{ fontSize: '12px', fontWeight: '600' }}>New Main Image</span>
                                                <span style={{ fontSize: '11px', color: 'var(--admin-text-muted)' }}>{mainImageFile.name}</span>
                                            </div>
                                            <button type="button" className="admin-btn-remove-file" onClick={() => setMainImageFile(null)} style={{ background: 'none', border: 'none', color: 'var(--admin-danger)', fontSize: '12px', cursor: 'pointer' }}>Remove</button>
                                        </div>
                                    )}
                                    {!mainImageFile && formData.image && (
                                        <div className="admin-form-image-preview">
                                            <img src={formData.image} alt="Current Main" />
                                            <span style={{ fontSize: '12px', color: 'var(--admin-text-soft)' }}>Current Main Image</span>
                                        </div>
                                    )}
                                </div>

                                <div className="admin-form-group">
                                    <label>Secondary Images (Max 4)</label>
                                    
                                    {/* Existing Secondary Images */}
                                    {formData.images && formData.images.length > 0 && (
                                        <div className="admin-image-list" style={{ marginBottom: '10px' }}>
                                            {formData.images.map((imgUrl, idx) => (
                                                <div key={`existing-${idx}`} className="admin-image-list-item">
                                                    <img src={imgUrl} alt="Existing secondary" style={{ width: '32px', height: '32px', objectFit: 'cover', borderRadius: '4px' }} />
                                                    <span className="admin-image-list-url">Current Secondary {idx + 1}</span>
                                                    <button type="button" onClick={() => handleRemoveExistingSecondaryImage(idx)}>Remove</button>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Newly Chosen Secondary Images */}
                                    {secondaryImageFiles.length > 0 && (
                                        <div className="admin-image-list" style={{ marginBottom: '10px' }}>
                                            {secondaryImageFiles.map((file, idx) => (
                                                <div key={`new-${idx}`} className="admin-image-list-item">
                                                    <img src={URL.createObjectURL(file)} alt="New secondary preview" style={{ width: '32px', height: '32px', objectFit: 'cover', borderRadius: '4px' }} />
                                                    <span className="admin-image-list-url">New: {file.name}</span>
                                                    <button type="button" onClick={() => handleRemoveNewSecondaryImage(idx)}>Remove</button>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* File chooser if combined count is less than 4 */}
                                    {((formData.images?.length || 0) + secondaryImageFiles.length) < 4 && (
                                        <div className="admin-file-input-wrapper">
                                            <label className="admin-file-upload-btn">
                                                <FiUpload size={14} style={{ marginRight: '8px' }} />
                                                Choose Secondary Images
                                                <input
                                                    type="file"
                                                    multiple
                                                    accept="image/*"
                                                    onChange={handleSecondaryFilesChange}
                                                    style={{ display: 'none' }}
                                                />
                                            </label>
                                        </div>
                                    )}
                                    <span style={{ fontSize: '11px', color: 'var(--admin-text-muted)', marginTop: '4px' }}>
                                        Total added: {((formData.images?.length || 0) + secondaryImageFiles.length)} of 4
                                    </span>
                                </div>

                                {isUploading && (
                                    <div className="admin-modal__error-alert" style={{ background: 'rgba(224, 144, 47, 0.1)', border: '1px solid var(--admin-accent)', color: 'var(--admin-text)' }}>
                                        Uploading image assets to Firebase Storage...
                                    </div>
                                )}
                            </div>

                            <div className="admin-modal__footer">
                                <button type="button" className="admin-btn admin-btn--outline" onClick={handleCloseModal} disabled={isUploading}>
                                    Cancel
                                </button>
                                <button type="submit" className="admin-btn admin-btn--primary" disabled={isUploading}>
                                    {isUploading ? 'Uploading & Saving...' : (isEditing ? 'Save Changes' : 'Create Product')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Confirm Delete Popup Dialog */}
            {deleteConfirmOpen && (
                <div className="admin-modal-overlay">
                    <div className="admin-confirm-modal" role="dialog" aria-modal="true">
                        <h3>Confirm Deletion</h3>
                        <p>Are you sure you want to delete product <strong>{productToDelete?.name}</strong>? This action is permanent and cannot be undone.</p>
                        <div className="admin-confirm-modal__footer">
                            <button type="button" className="admin-btn admin-btn--outline" onClick={() => setDeleteConfirmOpen(false)}>
                                Cancel
                            </button>
                            <button type="button" className="admin-btn admin-btn--danger" onClick={handleConfirmDelete}>
                                Delete Product
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default AdminProductsPage
