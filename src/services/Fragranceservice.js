// Fragrance catalog CRUD — used by the Fragrance Management page. Reads
// and writes the `fragrance` Firestore collection. Components never touch
// Firestore directly — they call these functions.

import { db, storage } from '../firebase/firebase.js'
import {
  collection,
  onSnapshot,
  query,
  orderBy,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage'

const COLLECTION = 'fragrance'

// Subscribes to the fragrance collection in real time (ordered newest
// first) and calls `onChange(fragrances)` on every update. Returns an
// unsubscribe function — call it in a useEffect cleanup.
export function subscribeFragrances(onChange, onError) {
  const q = query(collection(db, COLLECTION), orderBy('createdAt', 'desc'))
  return onSnapshot(
    q,
    (snapshot) => {
      const fragrances = snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }))
      onChange(fragrances)
    },
    (error) => {
      console.error('subscribeFragrances error:', error)
      onError?.(error)
    },
  )
}

// Creates a new fragrance document. `imageFile` (optional) is uploaded to
// Storage first; its download URL is saved as `imageUrl` on the document.
export async function createFragrance(data, imageFile) {
  let imageUrl = null
  let imagePath = null

  if (imageFile) {
    const extension = imageFile.name.split('.').pop()
    const sanitizedName = data.name.trim().replace(/[^a-zA-Z0-9-_]/g, '_').toLowerCase()
    imagePath = `fragrance/${sanitizedName}.${extension}`

    const storageRef = ref(storage, imagePath)
    await uploadBytes(storageRef, imageFile)
    imageUrl = await getDownloadURL(storageRef)
  }

  const docRef = await addDoc(collection(db, COLLECTION), {
    ...data,
    imageUrl,
    imagePath,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })

  return docRef.id
}

// Updates an existing fragrance document. If a new `imageFile` is passed,
// the old stored image (if any) is deleted and replaced.
export async function updateFragrance(id, data, imageFile, previousImagePath) {
  let imageUrl = data.imageUrl ?? null
  let imagePath = previousImagePath ?? null

  if (imageFile) {
    if (previousImagePath) {
      try {
        const oldStorageRef = ref(storage, previousImagePath)
        await deleteObject(oldStorageRef)
      } catch (err) {
        console.error('Failed to delete old fragrance image:', err)
      }
    }
    const extension = imageFile.name.split('.').pop()
    const sanitizedName = data.name.trim().replace(/[^a-zA-Z0-9-_]/g, '_').toLowerCase()
    imagePath = `fragrance/${sanitizedName}.${extension}`

    const storageRef = ref(storage, imagePath)
    await uploadBytes(storageRef, imageFile)
    imageUrl = await getDownloadURL(storageRef)
  }

  await updateDoc(doc(db, COLLECTION, id), {
    ...data,
    imageUrl,
    imagePath,
    updatedAt: serverTimestamp(),
  })
}

// Deletes a fragrance document and its stored image (if any).
export async function deleteFragrance(id, imagePath) {
  if (imagePath) {
    try {
      const storageRef = ref(storage, imagePath)
      await deleteObject(storageRef)
    } catch (err) {
      console.error('Failed to delete fragrance image on document deletion:', err)
    }
  }
  await deleteDoc(doc(db, COLLECTION, id))
}