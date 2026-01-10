import { useState, useEffect } from "react"
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip,
  IconButton,
  Badge,
  Stack,
  Tooltip
} from "@mui/material"
import { ShoppingCart, Add, Remove, Delete } from "@mui/icons-material"
import type { Product } from "../models/product.ts"

interface ProductCardProps {
  product: Product
  quantity?: number
  onAddToCart?: (product: Product) => void
  onSetQuantity?: (product: Product, quantity: number) => void
}

export const ProductCard = ({
                              product,
                              quantity: propQuantity = 0,
                              onAddToCart,
                              onSetQuantity
                            }: ProductCardProps) => {
  const [localQuantity, setLocalQuantity] = useState(1)
  const isCartMode = onSetQuantity !== undefined

  // Update local quantity when propQuantity changes (for cart mode)
  useEffect(() => {
    if (isCartMode) {
      setLocalQuantity(Math.max(0, propQuantity))
    }
  }, [propQuantity, isCartMode])

  const handleIncrement = () => {
    const newQuantity = localQuantity + 1
    setLocalQuantity(newQuantity)

    if (isCartMode && onSetQuantity) {
      onSetQuantity(product, newQuantity)
    }
  }

  const handleDecrement = () => {
    const newQuantity = Math.max(0, localQuantity - 1)
    setLocalQuantity(newQuantity)

    if (isCartMode && onSetQuantity) {
      onSetQuantity(product, newQuantity)
    }
  }

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product)
      if (!isCartMode) {
        setLocalQuantity(1) // Reset to 1 for page mode after adding
      }
    }
  }

  const calculateTotal = () => {
    const price = parseFloat(product.price) || 0
    return (price * localQuantity).toFixed(2)
  }

  const renderQuantityControls = () => {
    if (isCartMode) {
      return (
        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          justifyContent: 'space-between',
          width: '100%',
          mb: 2
        }}>
          <Typography variant="body1" color="text.secondary">
            Quantity:
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Tooltip title="Decrease quantity">
              <IconButton
                size="small"
                onClick={handleDecrement}
                disabled={localQuantity <= 0}
                sx={{
                  border: 1,
                  borderColor: 'divider',
                  borderRadius: 1,
                  bgcolor: localQuantity <= 0 ? 'action.disabledBackground' : 'background.paper'
                }}
              >
                <Remove fontSize="small" />
              </IconButton>
            </Tooltip>

            <Badge
              badgeContent={localQuantity}
              color="primary"
              sx={{
                minWidth: 40,
                textAlign: 'center',
                '& .MuiBadge-badge': {
                  fontSize: '0.875rem',
                  minWidth: '24px',
                  height: '24px',
                  borderRadius: '50%'
                }
              }}
            />

            <Tooltip title="Increase quantity">
              <IconButton
                size="small"
                onClick={handleIncrement}
                sx={{
                  border: 1,
                  borderColor: 'divider',
                  borderRadius: 1
                }}
              >
                <Add fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      )
    } else {
      return null
    }
  }

  return (
    <Card
      sx={{
        width: '100%',
        maxWidth: isCartMode ? '100%' : 400,
        borderRadius: 2,
        overflow: 'hidden',
        transition: "all 0.3s ease-in-out",
        "&:hover": {
          transform: isCartMode ? "translateY(-2px)" : "translateY(-4px)",
          boxShadow: isCartMode ? 3 : 6
        }
      }}
    >
      <Box
        sx={{
          height: 200,
          bgcolor: 'primary.light',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative'
        }}
      >
        {!product.active && (
          <Chip
            label="Inactive"
            color="error"
            sx={{
              position: 'absolute',
              top: 16,
              right: 16
            }}
          />
        )}
        <Typography variant="h4" sx={{ color: 'white', opacity: 0.8 }}>
          {product?.name?.charAt(0) || 'P'}
        </Typography>
      </Box>

      <CardContent>
        <Typography
          gutterBottom
          variant="h5"
          component="div"
          sx={{
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}
        >
          {product.name}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 3,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            minHeight: '2.8em'
          }}
        >
          {product.description}
        </Typography>

        {/* Quantity Controls */}
        {renderQuantityControls()}

        {/* Price Information */}
        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 2,
          flexWrap: 'wrap',
          gap: 1
        }}>
          <Stack spacing={0.5}>
            <Typography variant="body2" color="text.secondary">
              Unit Price
            </Typography>
            <Typography variant="h5" color="primary">
              {product.price} {product.currency.toUpperCase()}
            </Typography>
          </Stack>

          {isCartMode && localQuantity > 0 && (
            <Stack spacing={0.5} sx={{ textAlign: 'right' }}>
              <Typography variant="body2" color="text.secondary">
                Total
              </Typography>
              <Typography variant="h5" color="success.main">
                {calculateTotal()} {product.currency.toUpperCase()}
              </Typography>
            </Stack>
          )}
        </Box>
      </CardContent>

      <CardActions sx={{ p: 3, pt: 0 }}>
        {isCartMode ? (
          // Cart Mode: Show current quantity status
          <Button
            fullWidth
            variant="outlined"
            color="primary"
            disabled={localQuantity <= 0}
            sx={{
              py: 1.5,
              borderRadius: 2,
              textTransform: 'none',
              fontSize: '1rem'
            }}
          >
            {localQuantity <= 0
              ? 'Item will be removed'
              : `Quantity: ${localQuantity}`}
          </Button>
        ) : (
          // Page Mode: Add to Cart button
          <Button
            fullWidth
            variant="contained"
            startIcon={<ShoppingCart />}
            onClick={handleAddToCart}
            disabled={!product.active || localQuantity <= 0}
            sx={{
              py: 1.5,
              borderRadius: 2,
              textTransform: 'none',
              fontSize: '1rem',
              fontWeight: 600
            }}
          >
            {localQuantity <= 0
              ? 'Select Quantity'
              : `Add to Cart ${localQuantity > 1 ? `(${localQuantity})` : ''}`}
          </Button>
        )}
      </CardActions>
    </Card>
  )
}