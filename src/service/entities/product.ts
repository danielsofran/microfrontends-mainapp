import {BaseCRUDService} from "../base.ts"
import type {Product} from "../../models/product"
import type {Cart} from "../../models/cart.ts"

class ProductService extends BaseCRUDService<Product> {
  constructor() {
    super("/products")
  }

  getPaymentLink(cart: Cart): Promise<string> {
    return fetch(`${this.baseUrl}/payment/link`, {
      method: 'POST',
      headers: this.headers,
      body: JSON.stringify(cart),
    }).then(res => {
      if(!res.ok) {
        return Promise.reject('Failed to get payment link')
      }
      return res.text()
    })
  }
}

export const productService = new ProductService()