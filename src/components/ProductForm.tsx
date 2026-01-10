import { useState } from "react"
import type { Product } from "../models/product.ts"
import {
  Box,
  Button,
  Typography,
  TextField,
  FormControlLabel,
  Switch,
  Stack,
  IconButton,
  Alert,
  CircularProgress,
  Divider,
  Grid,
  Paper
} from "@mui/material"
import {
  Edit,
  Delete,
  Close,
  Save,
} from "@mui/icons-material"

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: '95%', sm: '90%', md: 800 },
  maxHeight: '90vh',
  overflow: 'auto',
  bgcolor: 'background.paper',
  borderRadius: 2,
  boxShadow: 24,
  p: 4
}

interface ProductFormProps {
  product?: Product
  mode: 'view' | 'edit' | 'add'
  onClose: () => void
  onSave: (product: Product) => Promise<void>
  onDelete?: (product: Product) => Promise<void>
}

export const ProductForm = ({ product, mode, onClose, onSave, onDelete }: ProductFormProps) => {
  const [formData, setFormData] = useState<Product>(
    product || {
      name: '',
      description: '',
      active: true,
      price: '0.00',
      currency: 'ron'
    }
  )
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>('')

  const isViewMode = mode === 'view'
  const isEditMode = mode === 'edit'
  const isAddMode = mode === 'add'

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    // Allow only numbers and decimal point
    if (/^\d*\.?\d*$/.test(value)) {
      setFormData(prev => ({
        ...prev,
        price: value || '0.00'
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await onSave(formData)
      onClose()
    } catch (err: any) {
      setError(err.message || 'Failed to save product')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!product || !onDelete) return

    if (window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
      setLoading(true)
      try {
        await onDelete(product)
        onClose()
      } catch (err: any) {
        setError(err.message || 'Failed to delete product')
      } finally {
        setLoading(false)
      }
    }
  }

  return (
    <Box sx={style}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" component="h2">
          {isAddMode && 'Add New Product'}
          {isEditMode && `Edit Product: ${product?.name}`}
          {isViewMode && `Product Details: ${product?.name}`}
        </Typography>
        <IconButton onClick={onClose}>
          <Close />
        </IconButton>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Product Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              disabled={isViewMode}
              required
              InputProps={{
                readOnly: isViewMode
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              disabled={isViewMode}
              InputProps={{
                readOnly: isViewMode
              }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Price"
              name="price"
              value={formData.price}
              onChange={handlePriceChange}
              disabled={isViewMode}
              required
              InputProps={{
                readOnly: isViewMode,
                endAdornment: (
                  <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                    {formData.currency.toUpperCase()}
                  </Typography>
                )
              }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              select
              label="Currency"
              name="currency"
              value={formData.currency}
              onChange={handleChange}
              disabled={isViewMode}
              required
              SelectProps={{
                native: true,
                readOnly: isViewMode
              }}
            >
              <option value="ron">RON</option>
              <option value="eur">EUR</option>
              <option value="usd">USD</option>
            </TextField>
          </Grid>

          <Grid item xs={12}>
            <FormControlLabel
              control={
                <Switch
                  name="active"
                  checked={formData.active}
                  onChange={handleChange}
                  disabled={isViewMode}
                  color="primary"
                />
              }
              label={formData.active ? "Active" : "Inactive"}
              sx={{
                '& .MuiFormControlLabel-label': {
                  color: formData.active ? 'success.main' : 'error.main',
                  fontWeight: 500
                }
              }}
            />
          </Grid>

          {isViewMode && product && (
            <>
              <Grid item xs={12}>
                <Divider sx={{ my: 2 }} />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Created
                  </Typography>
                  <Typography variant="body1">
                    {product.created ? new Date(product.created).toLocaleString() : 'N/A'}
                  </Typography>
                </Paper>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Last Updated
                  </Typography>
                  <Typography variant="body1">
                    {product.updated ? new Date(product.updated).toLocaleString() : 'N/A'}
                  </Typography>
                </Paper>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Product ID
                  </Typography>
                  <Typography variant="body1">
                    {product.id || 'Not saved yet'}
                  </Typography>
                </Paper>
              </Grid>
            </>
          )}
        </Grid>

        <Stack direction="row" spacing={2} justifyContent="flex-end" mt={4}>
          <Button
            onClick={onClose}
            variant="outlined"
            disabled={loading}
          >
            Cancel
          </Button>

          {isViewMode && onDelete && (
            <Button
              onClick={handleDelete}
              variant="contained"
              color="error"
              startIcon={<Delete />}
              disabled={loading}
            >
              Delete
            </Button>
          )}

          {isViewMode && product && (
            <Button
              variant="contained"
              startIcon={<Edit />}
              onClick={() => {
                // Switch to edit mode by updating the parent state
                // This would be handled by the parent component
              }}
            >
              Edit
            </Button>
          )}

          {!isViewMode && (
            <Button
              type="submit"
              variant="contained"
              color="primary"
              startIcon={<Save />}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} /> : isAddMode ? 'Create Product' : 'Save Changes'}
            </Button>
          )}
        </Stack>
      </form>
    </Box>
  )
}