import {Stack, Box, Button} from "@mui/material"
import type {Product} from "../models/product"
import {useState, useEffect} from "react"
import {productService} from "../service/entities/product"
import {ProductCard} from "../components/ProductCard"
import type {Cart, CartElement} from "../models/cart"


export const ProductsUserPage = () => {
  const [items, setItems] = useState<Product[]>([])
  const [selectedItems, setSelectedItems] = useState<CartElement[]>([])
  const [isCart, setIsCart] = useState<boolean>(false)

  useEffect(() => {
    productService.getAll().then(products => {
      setItems(products)
    }).catch((_err: any) => {
      alert("Cannot get items")
    })
  }, [])

  const gotoCart = () => {
    if (selectedItems.length > 0) {
      setIsCart(true)
    }
  }

  const onAddToCart = (product: Product) => {
    const exists = selectedItems.find(item => item.product.name === product.name)
    if (!exists) {
      const newItem: CartElement = {
        product,
        quantity: 1
      }
      const newSelectedItems = [...selectedItems, newItem]
      setSelectedItems(newSelectedItems)
    }
  }

  const onSetQuantity = (product: Product, quantity: number) => {
    const updatedItems = selectedItems.map(item => {
      if (item.product.name === product.name) {
        return { ...item, quantity }
      }
      return item
    }).filter(item => item.quantity > 0)
    setSelectedItems(updatedItems)
    if (updatedItems.length === 0) {
      setIsCart(false)
    }
  }

  const onBuy = () => {
    const cart: Cart = { products: selectedItems }
    productService.getPaymentLink(cart).then(link => {
      window.location.href = link
    }).catch(e => {
      alert("Cannot process payment: " + JSON.stringify(e))
    })
  }

  return isCart ? (
    <Box>
      <Stack spacing={2}>
        {selectedItems.map((item) => (
          <ProductCard key={item.product.name + "_cart"} product={item.product} onSetQuantity={onSetQuantity} />
        ))}
      </Stack>
      <Box display="flex" justifyContent="flex-end">
        <Box mt={2} mr={2}>
          <strong>Total: {selectedItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0)} RON</strong>
        </Box>
        <Button variant="contained" color="primary" onClick={onBuy}>
          Buy
        </Button>
      </Box>
    </Box>
  ) : (
    <Box>
      <Stack spacing={2}>
        {items.map((item) => (
          <ProductCard key={item.name} product={item} onAddToCart={onAddToCart} />
        ))}
      </Stack>
      <Box display="flex" justifyContent="flex-end">
        <Box mt={2} mr={2}>
          <strong>Total items in cart: {selectedItems.length}</strong>
        </Box>
        <Button variant="contained" color="primary" onClick={gotoCart}>
          Go to Cart
        </Button>
      </Box>
    </Box>
  )
}