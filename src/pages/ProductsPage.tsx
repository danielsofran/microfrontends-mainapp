import {useEffect, useState} from "react"
import type {Product} from "../models/product.ts"
import {productService} from "../service/entities/product.ts"
import {Alert, Box, Button, CircularProgress, Container, Modal, Paper, Typography} from "@mui/material"
// @ts-ignore
import { ProductList } from "products-app/ProductList"
import {Add} from "@mui/icons-material"
// @ts-ignore
import {ProductForm} from "products-app/ProductForm"

export const ProductsPage = () => {
  const [items, setItems] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState<'view' | 'edit' | 'add'>('view')
  const [selectedProduct, setSelectedProduct] = useState<Product | undefined>()
  const [error, setError] = useState<string>('')

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    setLoading(true)
    setError('')
    try {
      const products = await productService.getAll()
      setItems(products)
    } catch (err: any) {
      setError('Failed to load products')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product)
    setModalMode('view')
    setModalOpen(true)
  }

  const handleEdit = (product: Product) => {
    setSelectedProduct(product)
    setModalMode('edit')
    setModalOpen(true)
  }

  const handleAddNew = () => {
    setSelectedProduct(undefined)
    setModalMode('add')
    setModalOpen(true)
  }

  const handleDelete = async (product: Product) => {
    if (window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
      try {
        if (product.id) {
          await productService.delete(product.id)
          setItems(prev => prev.filter(p => p.id !== product.id))
          setModalOpen(false)
        }
      } catch (err: any) {
        alert('Failed to delete product')
        console.error(err)
      }
    }
  }

  const handleSave = async (product: Product) => {
    try {
      let savedProduct: Product

      if (modalMode === 'add') {
        savedProduct = await productService.create(product)
        setItems(prev => [...prev, savedProduct])
      } else if (modalMode === 'edit' && selectedProduct?.id) {
        savedProduct = await productService.patch(selectedProduct.id, product)
        setItems(prev => prev.map(p => p.id === selectedProduct.id ? savedProduct : p))
      } else {
        throw new Error('Invalid operation')
      }

      setSelectedProduct(savedProduct)
      setModalMode('view')
    } catch (err: any) {
      console.error(err)
      throw new Error(err.message || 'Failed to save product')
    }
  }

  const handleCloseModal = () => {
    setModalOpen(false)
    setSelectedProduct(undefined)
  }

  return (
    <Box>
      <Container sx={{
        mb: 3,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 2
      }}>
        <Typography variant="h4" component="h1" fontWeight={600}>
          Products Management
        </Typography>

        <Button
          variant="contained"
          color="success"
          startIcon={<Add />}
          sx={{ py: 1, px: 3 }}
          onClick={handleAddNew}
        >
          Add New Product
        </Button>
      </Container>

      <Container>
        {error ? (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        ) : loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        ) : items.length === 0 ? (
          <Paper sx={{ p: 8, textAlign: 'center', borderRadius: 2 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No products found
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Get started by adding your first product
            </Typography>
            <Button
              variant="contained"
              color="primary"
              startIcon={<Add />}
              onClick={handleAddNew}
            >
              Add First Product
            </Button>
          </Paper>
        ) : (
          <ProductList
            products={items}
            onViewDetails={handleViewDetails}
            onEdit={handleEdit}
            onDelete={(product: Product) => handleDelete(product)}
            onAddNew={handleAddNew}
          />
        )}
      </Container>

      <Modal
        open={modalOpen}
        onClose={handleCloseModal}
        aria-labelledby="product-modal-title"
        aria-describedby="product-modal-description"
      >
        <ProductForm
          product={selectedProduct}
          mode={modalMode}
          onClose={handleCloseModal}
          onSave={handleSave}
          onDelete={modalMode === 'view' ? handleDelete : undefined}
        />
      </Modal>
    </Box>
  )
}