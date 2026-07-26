import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiX, FiUploadCloud, FiLoader } from 'react-icons/fi'
import fragranceFamily from '../../data/FragranceFamily.js'
import './FragranceForm.css'

const EMPTY_FORM = {
  name: '',
  description: '',
  family: fragranceFamily[0]?.name ?? '',
  code: '',
  status: 'In Stock',
  featured: false,
}

// Shared Add/Edit modal for the Fragrance Management page. `fragrance`
// (optional) pre-fills the form and switches the header/submit button into
// "edit" mode — same form, no duplicated markup between add and edit flows.
function FragranceForm({ isOpen, fragrance, onClose, onSubmit, isSubmitting }) {
  const isEdit = Boolean(fragrance)
  const [form, setForm] = useState(EMPTY_FORM)
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)

  // Reset (or pre-fill, for edit) whenever the modal opens for a
  // different fragrance / a fresh "Add".
  useEffect(() => {
    if (!isOpen) return
    if (fragrance) {
      setForm({
        name: fragrance.name ?? '',
        description: fragrance.description ?? '',
        family: fragrance.family ?? fragranceFamily[0]?.name ?? '',
        code: fragrance.code ?? '',
        status: fragrance.status ?? 'In Stock',
        featured: Boolean(fragrance.featured),
      })
      setImagePreview(fragrance.imageUrl ?? null)
    } else {
      setForm(EMPTY_FORM)
      setImagePreview(null)
    }
    setImageFile(null)
  }, [isOpen, fragrance])

  if (!isOpen) return null

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const handleImageChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(form, imageFile)
  }

  return (
    <AnimatePresence>
      <div className="fragrance-form-overlay" onClick={onClose}>
        <motion.div
          className="fragrance-form"
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.18 }}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="fragrance-form__header">
            <h2>{isEdit ? 'Update Fragrance' : 'Add Fragrance'}</h2>
            <button type="button" className="fragrance-form__close" onClick={onClose} aria-label="Close">
              <FiX size={18} />
            </button>
          </div>

          <form className="fragrance-form__body admin-scroll" onSubmit={handleSubmit}>
            <div className="fragrance-form__grid">
              <label className="fragrance-form__field fragrance-form__field--full">
                <span>Name</span>
                <input type="text" value={form.name} onChange={handleChange('name')} placeholder="e.g. Amber Woods" required />
              </label>

              <label className="fragrance-form__field fragrance-form__field--full">
                <span>Description</span>
                <textarea rows="3" value={form.description} onChange={handleChange('description')} placeholder="Short scent description…" required />
              </label>

              <label className="fragrance-form__field">
                <span>Family</span>
                <select value={form.family} onChange={handleChange('family')} required>
                  {fragranceFamily.map((f) => (
                    <option key={f.id} value={f.name}>
                      {f.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="fragrance-form__field">
                <span>Code</span>
                <input type="text" value={form.code} onChange={handleChange('code')} placeholder="e.g. FR-AMW-01" required />
              </label>

              <label className="fragrance-form__field">
                <span>Status</span>
                <select value={form.status} onChange={handleChange('status')}>
                  <option value="In Stock">In Stock</option>
                  <option value="Out of Stock">Out of Stock</option>
                </select>
              </label>

              <div className="fragrance-form__field">
                <span>Featured</span>
                <div className="fragrance-form__radio-group">
                  <label className="fragrance-form__radio">
                    <input
                      type="radio"
                      name="featured"
                      checked={form.featured === true}
                      onChange={() => setForm((prev) => ({ ...prev, featured: true }))}
                    />
                    Yes
                  </label>
                  <label className="fragrance-form__radio">
                    <input
                      type="radio"
                      name="featured"
                      checked={form.featured === false}
                      onChange={() => setForm((prev) => ({ ...prev, featured: false }))}
                    />
                    No
                  </label>
                </div>
              </div>

              <label className="fragrance-form__field fragrance-form__field--full">
                <span>Image</span>
                <div className="fragrance-form__upload">
                  {imagePreview ? (
                    <img src={imagePreview} alt="" className="fragrance-form__preview" />
                  ) : (
                    <div className="fragrance-form__preview fragrance-form__preview--empty">
                      <FiUploadCloud size={20} />
                    </div>
                  )}
                  <div className="fragrance-form__upload-controls">
                    <input type="file" accept="image/*" id="fragrance-image" onChange={handleImageChange} />
                    <label htmlFor="fragrance-image" className="fragrance-form__upload-btn">
                      Choose Image
                    </label>
                    <span className="fragrance-form__upload-hint">PNG or JPG, up to ~2MB</span>
                  </div>
                </div>
              </label>
            </div>

            <div className="fragrance-form__footer">
              <button type="button" className="fragrance-form__btn fragrance-form__btn--ghost" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="fragrance-form__btn fragrance-form__btn--primary" disabled={isSubmitting}>
                {isSubmitting && <FiLoader className="fragrance-form__spin" size={15} />}
                {isEdit ? 'Update Fragrance' : 'Add Fragrance'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

export default FragranceForm

