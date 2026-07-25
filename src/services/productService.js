import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/firebase.js";

export async function getProducts() {
    const productsRef = collection(db, "products");
    const snapshot = await getDocs(productsRef);
    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
    }));
}

export async function createProduct(productData) {
    const productsRef = collection(db, "products");
    const docRef = await addDoc(productsRef, {
        ...productData,
        createdAt: serverTimestamp()
    });
    return docRef.id;
}

export async function updateProduct(productId, productData) {
    const productRef = doc(db, "products", productId);
    await updateDoc(productRef, productData);
}

export async function deleteProduct(productId) {
    const productRef = doc(db, "products", productId);
    await deleteDoc(productRef);
}

export async function getCategories() {
    const categoriesRef = collection(db, "Category");
    const snapshot = await getDocs(categoriesRef);
    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
    }));
}