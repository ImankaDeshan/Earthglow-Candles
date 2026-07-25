import { useState, useCallback } from 'react'

// Shared open/close state for the Product Detail modal. Any page with a
// grid of ProductCards can use this instead of re-implementing the same
// selectedProduct state.
export function useProductModal() {
    const [selectedProduct, setSelectedProduct] = useState(null)

    const openProduct = useCallback((product) => setSelectedProduct(product), [])
    const closeProduct = useCallback(() => setSelectedProduct(null), [])

    return { selectedProduct, openProduct, closeProduct }
}