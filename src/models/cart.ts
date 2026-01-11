import type {Product} from "./product.ts"

export interface CartElement {
  product: Partial<Product>
  quantity: number
}

export interface Cart {
  products: CartElement[]
}