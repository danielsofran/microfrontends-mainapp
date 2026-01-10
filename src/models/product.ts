

export interface Product {
  id?: number
  name: string
  description: string
  active: boolean
  price: string
  currency: string
  created?: string
  updated?: string
}

export const defaultProduct: Product = {
  name: '',
  description: '',
  active: true,
  price: '0.00',
  currency: 'ron',
}
