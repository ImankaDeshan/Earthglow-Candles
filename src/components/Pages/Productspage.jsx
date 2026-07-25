import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "./productcard.jsx";
import { useProductModal } from "../Utility/Useproductmodal.js";
import ProductDetailModal from "./Productdetailmodal.jsx";
import { FiChevronLeft, FiChevronRight, FiArrowLeft } from "react-icons/fi";
import "./Productspage.css";

import { getProducts } from "../../services/productService.js";

function ProductsPage({ onBack }) {
    const location = useLocation();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { selectedProduct, openProduct, closeProduct } = useProductModal();

    // Auto-open selected product when navigating from home page preview
    useEffect(() => {
        if (location.state?.selectedProduct) {
            openProduct(location.state.selectedProduct);
            // Clear navigation state so that page refresh doesn't reopen it
            window.history.replaceState({}, document.title);
        }
    }, [location.state, openProduct]);

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const [productsPerPage, setProductsPerPage] = useState(48);

    // Fetch products
    useEffect(() => {
        async function fetchProducts() {
            setLoading(true);
            try {
                const data = await getProducts();
                setProducts(data);
            } catch (error) {
                console.error("Firebase Error:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchProducts();
    }, []);

    // Responsive pagination item counts
    useEffect(() => {
        const updateProductsPerPage = () => {
            const width = window.innerWidth;
            if (width >= 1280) {
                setProductsPerPage(48); // 6 columns * 8 rows
            } else if (width >= 1024) {
                setProductsPerPage(40); // 5 columns * 8 rows
            } else if (width >= 768) {
                setProductsPerPage(32); // 4 columns * 8 rows
            } else {
                setProductsPerPage(24); // 2 columns * 12 rows
            }
        };

        updateProductsPerPage();
        window.addEventListener("resize", updateProductsPerPage);
        return () => window.removeEventListener("resize", updateProductsPerPage);
    }, []);

    // Pagination bounds calculation
    const totalPages = Math.ceil(products.length / productsPerPage);

    useEffect(() => {
        if (currentPage > totalPages && totalPages > 0) {
            setCurrentPage(1);
        }
    }, [totalPages, currentPage]);

    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);

    // Calculate subset of page numbers to render (nearest 5)
    const getPageNumbers = () => {
        const pages = [];
        let startPage = Math.max(1, currentPage - 2);
        let endPage = Math.min(totalPages, startPage + 4);

        if (endPage - startPage < 4) {
            startPage = Math.max(1, endPage - 4);
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }

        return {
            pages,
            showLastPage: endPage < totalPages,
            showEllipsis: endPage < totalPages - 1
        };
    };

    const { pages, showLastPage, showEllipsis } = getPageNumbers();

    return (
        <section className="products-page">
            <button className="products-page__back" onClick={onBack}>
                <FiArrowLeft size={16} />
                Back
            </button>

            <div className="products-page__banner">
                <span className="products-page__eyebrow">Collection</span>
                <h1 className="products-page__title">Our Candle Collection</h1>
                <p className="products-page__subtitle">
                    Explore our hand-poured natural soy wax candles designed to bring warmth, peace, and beautiful fragrance to your spaces.
                </p>
            </div>

            {loading ? (
                <div className="products-page__loader" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px', gap: '16px' }}>
                    <div className="products-page__spinner" style={{ width: '40px', height: '40px', border: '3px solid var(--bg-plaster-speck, #e6e0d5)', borderTopColor: 'var(--accent-amber, #e0902f)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                    <span style={{ fontFamily: 'var(--font-body)', color: 'var(--ink-soft)' }}>Loading our collection...</span>
                </div>
            ) : products.length === 0 ? (
                <div className="products-page__empty" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px', gap: '8px' }}>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', color: 'var(--ink)' }}>No candles found</h3>
                    <p style={{ fontFamily: 'var(--font-body)', color: 'var(--ink-soft)' }}>Please check back later or add products to the catalog.</p>
                </div>
            ) : (
                <>
                    <div className="products-page__grid">
                        {currentProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onSelect={openProduct}
                            />
                        ))}
                    </div>

                    {/* Pagination Navigation Bar */}
                    {totalPages > 1 && (
                        <div className="products-page__pagination">
                            <button
                                type="button"
                                className="pagination-arrow"
                                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                                disabled={currentPage === 1}
                                aria-label="Previous Page"
                            >
                                <FiChevronLeft size={18} />
                            </button>

                            {pages.map((p) => (
                                <button
                                    key={p}
                                    type="button"
                                    className={`pagination-number ${p === currentPage ? "pagination-number--active" : ""}`}
                                    onClick={() => setCurrentPage(p)}
                                >
                                    {p}
                                </button>
                            ))}

                            {showEllipsis && <span className="pagination-ellipsis">...</span>}

                            {showLastPage && (
                                <button
                                    type="button"
                                    className={`pagination-number ${totalPages === currentPage ? "pagination-number--active" : ""}`}
                                    onClick={() => setCurrentPage(totalPages)}
                                >
                                    {totalPages}
                                </button>
                            )}

                            <button
                                type="button"
                                className="pagination-arrow"
                                onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                                disabled={currentPage === totalPages}
                                aria-label="Next Page"
                            >
                                <FiChevronRight size={18} />
                            </button>
                        </div>
                    )}
                </>
            )}

            {selectedProduct && (
                <ProductDetailModal
                    product={selectedProduct}
                    onClose={closeProduct}
                />
            )}
        </section>
    );
}

export default ProductsPage;