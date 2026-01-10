import type {Product} from "./product.ts"

export interface CartElement {
  product: Partial<Product> | {name: string}
  quantity: number
}

export interface Cart {
  products: CartElement[]
}