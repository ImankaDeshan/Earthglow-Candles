import { useEffect, useMemo, useState } from 'react'
import { FiPlus } from 'react-icons/fi'
import PageHeader from '../../components/Pageheader.jsx'
import SearchBar from '../../components/SearchBar.jsx'
import FragranceCard from './Fragrancecard.jsx'
import FragranceForm from './Fragranceform.jsx'
import ConfirmModal from '../components/ConfirmModal.jsx'
import LoadingSpinner from '../components/LoadingSpinner.jsx'
import EmptyState from '../components/EmptyState.jsx'
import fragranceFamily from '../../data/FragranceFamily.js'
import {
  subscribeFragrances,
  createFragrance,
  updateFragrance,
  deleteFragrance,
} from '../../../services/Fragranceservice.js'
import './Fragrances.css'

function Fragrances() {
  const [fragrances, setFragrances] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)

  const [search, setSearch] = useState('')
  const [familyFilter, setFamilyFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingFragrance, setEditingFragrance] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [deleteTarget, setDeleteTarget] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)

  // Live Firestore subscription — the `fragrance` collection updates the
  // grid automatically the moment a doc is added/edited/removed, from
  // this tab or any other admin session.
  useEffect(() => {
    setIsLoading(true)
    const unsubscribe = subscribeFragrances(
      (data) => {
        setFragrances(data)
        setIsLoading(false)
      },
      (error) => {
        setLoadError(error)
        setIsLoading(false)
      },
    )
    return unsubscribe
  }, [])

  const filteredFragrances = useMemo(() => {
    const term = search.trim().toLowerCase()
    return fragrances.filter((f) => {
      const matchesSearch =
        !term || f.name?.toLowerCase().includes(term) || f.code?.toLowerCase().includes(term)
      const matchesFamily = familyFilter === 'all' || f.family === familyFilter
      const matchesStatus = statusFilter === 'all' || f.status === statusFilter
      return matchesSearch && matchesFamily && matchesStatus
    })
  }, [fragrances, search, familyFilter, statusFilter])

  const openAddForm = () => {
    setEditingFragrance(null)
    setIsFormOpen(true)
  }

  const openEditForm = (fragrance) => {
    setEditingFragrance(fragrance)
    setIsFormOpen(true)
  }

  const closeForm = () => {
    if (isSubmitting) return
    setIsFormOpen(false)
    setEditingFragrance(null)
  }

  const handleSubmit = async (formValues, imageFile) => {
    setIsSubmitting(true)
    try {
      if (editingFragrance) {
        await updateFragrance(editingFragrance.id, formValues, imageFile, editingFragrance.imagePath)
      } else {
        await createFragrance(formValues, imageFile)
      }
      setIsFormOpen(false)
      setEditingFragrance(null)
    } catch (error) {
      console.error('Failed to save fragrance:', error)
      // TODO: surface a toast/error banner once a notification system exists
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return
    setIsDeleting(true)
    try {
      await deleteFragrance(deleteTarget.id, deleteTarget.imagePath)
      setDeleteTarget(null)
    } catch (error) {
      console.error('Failed to delete fragrance:', error)
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="admin-fragrances-page">
      <PageHeader
        title="Fragrance Catalog"
        subtitle="View, search, and manage your Firestore fragrances."
        action={
          <button type="button" className="admin-fragrances-page__add-btn" onClick={openAddForm}>
            <FiPlus size={16} /> Add Fragrance
          </button>
        }
      />

      <div className="admin-fragrances-page__toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name or code…" />

        <select
          className="admin-fragrances-page__filter"
          value={familyFilter}
          onChange={(event) => setFamilyFilter(event.target.value)}
        >
          <option value="all">All Families</option>
          {fragranceFamily.map((f) => (
            <option key={f.id} value={f.name}>
              {f.name}
            </option>
          ))}
        </select>

        <select
          className="admin-fragrances-page__filter"
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="all">All Stock Status</option>
          <option value="In Stock">In Stock</option>
          <option value="Out of Stock">Out of Stock</option>
        </select>
      </div>

      {isLoading ? (
        <LoadingSpinner label="Loading fragrances…" />
      ) : loadError ? (
        <EmptyState
          title="Couldn't load fragrances"
          message="Check your Firebase config in .env.local and try again."
        />
      ) : filteredFragrances.length === 0 ? (
        <EmptyState
          title={fragrances.length === 0 ? 'No fragrances yet' : 'No matches'}
          message={
            fragrances.length === 0
              ? 'Click "Add Fragrance" to create your first one.'
              : 'Try a different search term or filter.'
          }
        />
      ) : (
        <div className="admin-fragrances-page__grid">
          {filteredFragrances.map((fragrance) => (
            <FragranceCard
              key={fragrance.id}
              fragrance={fragrance}
              onEdit={openEditForm}
              onDelete={setDeleteTarget}
            />
          ))}
        </div>
      )}

      <FragranceForm
        isOpen={isFormOpen}
        fragrance={editingFragrance}
        onClose={closeForm}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
      />

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete this fragrance?"
        message={deleteTarget ? `"${deleteTarget.name}" will be permanently removed.` : ''}
        confirmLabel={isDeleting ? 'Deleting…' : 'Delete'}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}

export default Fragrances