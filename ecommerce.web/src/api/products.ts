import type { Product } from '../types/product'

export async function getProducts(
    category: string
): Promise<Product[]> {
    const parameters = new URLSearchParams({ category })

    const response = await fetch(`/api/products?${parameters}`)

    if (!response.ok) {
        throw new Error('Could not fetch products.')
    }

    const products: Product[] = await response.json()

    return products
}
