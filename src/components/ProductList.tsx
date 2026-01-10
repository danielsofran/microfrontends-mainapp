import { useTheme } from "@emotion/react"
import type { Product } from "../models/product"
import {Box, Card, CardContent, Chip, IconButton, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip, Typography, useMediaQuery } from "@mui/material"
import {ArrowForward, Cancel, CheckCircle, Delete, Edit, Visibility} from "@mui/icons-material"


interface ProductListProps {
  products: Product[]
  onViewDetails: (product: Product) => void
  onEdit?: (product: Product) => void
  onDelete?: (product: Product) => void
  onAddNew?: () => void
}

export const ProductList = ({
                              products,
                              onViewDetails,
                              onEdit,
                              onDelete,
                              onAddNew
                            }: ProductListProps) => {
  const theme = useTheme()
  // @ts-ignore
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatPrice = (product: Product) => {
    return `${product.price} ${product.currency.toUpperCase()}`
  }

  // Mobile/Tablet View
  if (isMobile) {
    return (
      <Stack spacing={2}>
        {products.map((product) => (
          <Card
            key={product.id || product.name}
            sx={{
              cursor: 'pointer',
              transition: 'all 0.2s ease-in-out',
              '&:hover': {
                transform: 'translateY(-2px)',
                // @ts-ignore
                boxShadow: theme.shadows[4],
                backgroundColor: 'action.hover'
              }
            }}
            onClick={() => onViewDetails(product)}
          >
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <Box>
                  <Typography variant="h6" component="div" gutterBottom>
                    {product.name}
                  </Typography>
                  <Chip
                    label={product.active ? 'Active' : 'Inactive'}
                    size="small"
                    color={product.active ? 'success' : 'error'}
                    icon={product.active ? <CheckCircle fontSize="small" /> : <Cancel fontSize="small" />}
                    sx={{ mr: 1 }}
                  />
                  <Chip
                    label={formatPrice(product)}
                    size="small"
                    variant="outlined"
                    sx={{ mr: 1 }}
                  />
                </Box>
                <IconButton
                  size="small"
                  onClick={(e) => {
                    e.stopPropagation()
                    onViewDetails(product)
                  }}
                >
                  <ArrowForward fontSize="small" />
                </IconButton>
              </Box>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  mb: 2,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical'
                }}
              >
                {product.description}
              </Typography>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="caption" color="text.secondary">
                  Updated: {formatDate(product.updated)}
                </Typography>
                <Box>
                  {onEdit && (
                    <Tooltip title="Edit">
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation()
                          onEdit(product)
                        }}
                        sx={{ mr: 0.5 }}
                      >
                        <Edit fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  )}
                  {onDelete && (
                    <Tooltip title="Delete">
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation()
                          onDelete(product)
                        }}
                        color="error"
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  )}
                </Box>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Stack>
    )
  }

  // Desktop Table View
  return (
    <TableContainer
      component={Paper}
      sx={{
        borderRadius: 2,
        overflow: 'hidden'
      }}
    >
      <Table sx={{ minWidth: 650 }}>
        <TableHead sx={{ bgcolor: 'primary.main' }}>
          <TableRow>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Status</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Name</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Description</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Price</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Last Updated</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }} align="center">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((product) => (
            <TableRow
              key={product.id || product.name}
              hover
              sx={{
                cursor: 'pointer',
                '&:hover': {
                  backgroundColor: 'action.hover'
                },
                '&:last-child td, &:last-child th': { border: 0 }
              }}
              onClick={() => onViewDetails(product)}
            >
              <TableCell>
                <Chip
                  label={product.active ? 'Active' : 'Inactive'}
                  size="small"
                  color={product.active ? 'success' : 'error'}
                  icon={product.active ? <CheckCircle fontSize="small" /> : <Cancel fontSize="small" />}
                />
              </TableCell>
              <TableCell>
                <Typography variant="body1" fontWeight={500}>
                  {product.name}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    maxWidth: 300,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {product.description}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body1" fontWeight={500}>
                  {formatPrice(product)}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body2" color="text.secondary">
                  {formatDate(product.updated)}
                </Typography>
              </TableCell>
              <TableCell align="center">
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                  {onEdit && (
                    <Tooltip title="Edit">
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation()
                          onEdit(product)
                        }}
                        color="warning"
                      >
                        <Edit fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  )}

                  {onDelete && (
                    <Tooltip title="Delete">
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation()
                          onDelete(product)
                        }}
                        color="error"
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  )}
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}