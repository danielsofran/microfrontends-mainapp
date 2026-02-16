import { Stack, Box, Button, Alert, Snackbar, Typography } from "@mui/material"
import type { Product } from "../models/product"
import { useState, useEffect, useRef } from "react"
import { productService } from "../service/entities/product"
// @ts-ignore
import { ProductCard } from "products-app/ProductCard"
import type { Cart, CartElement } from "../models/cart"
import io, { Socket } from 'socket.io-client'

interface WebSocketConfig {
  url: string;
  priority: number;
}

export const BuyProducts = () => {
  const [items, setItems] = useState<Product[]>([])
  const [selectedItems, setSelectedItems] = useState<CartElement[]>([])
  const [isCart, setIsCart] = useState<boolean>(false)
  const [wsConnected, setWsConnected] = useState(false)
  const [notification, setNotification] = useState<{
    open: boolean
    message: string
    severity: 'success' | 'info' | 'warning' | 'error'
  }>({
    open: false,
    message: '',
    severity: 'info'
  })

  const socketRef = useRef<Socket | null>(null)

  // Load initial products
  useEffect(() => {
    loadProducts()
    connectWebSocket()

    // Cleanup on unmount
    return () => {
      disconnectWebSocket()
    }
  }, [])

  const loadProducts = async () => {
    try {
      const products = await productService.getAll()
      setItems(products)
    } catch (_err: any) {
      showNotification('Cannot get products', 'error')
    }
  }

  const connectWebSocket = async () => {
    const servers: WebSocketConfig[] = [
      { url: 'ws://localhost:7001', priority: 1 }, // Primary
      { url: 'ws://localhost:7002', priority: 2 }, // Failover
    ];

    let connected = false;
    let currentSocket: Socket | null = null;

    // Try each server in priority order
    for (const server of servers.sort((a, b) => a.priority - b.priority)) {
      try {
        const socket = await connectToServer(server.url);

        if (socket) {
          connected = true;
          currentSocket = socket;
          socketRef.current = socket;
          break; // Success, stop trying other servers
        }
      } catch (error) {
        console.warn(`Failed to connect to ${server.url}:`, error);
        // Continue to next server
      }
    }

    if (!connected) {
      console.error('Failed to connect to any WebSocket server');
      showNotification('Failed to connect to real-time updates', 'error');
      setWsConnected(false);
    }
    else {
      socketRef.current = currentSocket;
      setWsConnected(true);
    }
  };

  const connectToServer = (serverUrl: string): Promise<Socket | null> => {
    return new Promise((resolve, reject) => {
      const socket = io(`${serverUrl}/products/events`, {
        transports: ['websocket', 'polling'],
        reconnection: false, // We'll handle reconnection manually for failover
        timeout: 5000, // 5 second timeout
      });

      // Set up connection timeout
      const connectionTimeout = setTimeout(() => {
        socket.disconnect();
        socket.removeAllListeners();
        reject(new Error(`Connection timeout to ${serverUrl}`));
      }, 5000);

      // Success handler
      const onConnect = () => {
        clearTimeout(connectionTimeout);
        console.log(`Connected to WebSocket server: ${serverUrl}`);
        setupSocketListeners(socket);
        resolve(socket);
      };

      // Error handler
      const onError = (error: any) => {
        clearTimeout(connectionTimeout);
        socket.disconnect();
        socket.removeAllListeners();
        reject(error);
      };

      // Event listeners for initial connection
      socket.once('connect', onConnect);
      socket.once('connect_error', onError);
      socket.once('error', onError);

      // Also listen for immediate disconnection
      socket.once('disconnect', (reason) => {
        if (reason !== 'io client disconnect') {
          clearTimeout(connectionTimeout);
          socket.disconnect();
          socket.removeAllListeners();
          reject(new Error(`Disconnected from ${serverUrl}: ${reason}`));
        }
      });
    });
  };

  const setupSocketListeners = (socket: Socket) => {
    socket.on('connect', () => {
      setWsConnected(true);
      showNotification('Connected to real-time updates', 'success');
    });

    socket.on('disconnect', () => {
      setWsConnected(false);
      showNotification('Disconnected from real-time updates', 'warning');

      // Attempt reconnection with failover after disconnect
      setTimeout(() => {
        if (!socketRef.current?.connected) {
          console.log('Attempting reconnection with failover...');
          connectWebSocket();
        }
      }, 2000);
    });

    socket.on('connected', () => {
      console.log('WebSocket connection established');
    });

    // Handle product created event
    socket.on('created', (data: Product) => {
      handleProductCreated(data);
    });

    // Handle product updated event
    socket.on('updated', (data: Product) => {
      handleProductUpdated(data);
    });

    // Handle product deleted event
    socket.on('deleted', (data: Product) => {
      handleProductDeleted(data);
    });

    socket.on('error', (error: any) => {
      console.error('WebSocket error:', error);
      showNotification('WebSocket connection error', 'error');
    });
  };

  const disconnectWebSocket = () => {
    if (socketRef.current) {
      socketRef.current.disconnect()
      socketRef.current = null
      setWsConnected(false)
    }
  }

  const handleProductCreated = (product: Product) => {
    setItems(prev => {
      // Check if product already exists
      const exists = prev.find(p => p.id === product.id)
      if (!exists) {
        showNotification(`New product added: ${product.name}`, 'info')
        return [...prev, product]
      }
      return prev
    })
  }

  const handleProductUpdated = (updatedProduct: Product) => {
    setItems(prev => {
      const index = prev.findIndex(p => p.id === updatedProduct.id)
      if (index !== -1) {
        const updatedItems = [...prev]
        updatedItems[index] = updatedProduct

        // Also update in cart if present
        setSelectedItems(prevCart =>
          prevCart.map(item =>
            item.product.id === updatedProduct.id
              ? { ...item, product: updatedProduct }
              : item
          )
        )

        showNotification(`Product updated: ${updatedProduct.name}`, 'info')
        return updatedItems
      }
      return prev
    })
  }

  const handleProductDeleted = (deletedProduct: Product) => {
    setItems(prev => {
      const filtered = prev.filter(p => p.id !== deletedProduct.id)

      // Also remove from cart if present
      setSelectedItems(prevCart =>
        prevCart.filter(item => item.product.id !== deletedProduct.id)
      )

      showNotification(`Product removed: ${deletedProduct.name}`, 'warning')
      return filtered
    })
  }

  const showNotification = (message: string, severity: 'success' | 'info' | 'warning' | 'error') => {
    setNotification({
      open: true,
      message,
      severity
    })
  }

  const handleNotificationClose = () => {
    setNotification(prev => ({ ...prev, open: false }))
  }

  const gotoCart = () => {
    if (selectedItems.length > 0) {
      setIsCart(true)
    }
  }

  const gotoProducts = () => {
    setIsCart(false)
  }

  const onAddToCart = (product: Product) => {
    const exists = selectedItems.find(item => item.product.id === product.id)
    if (!exists) {
      const newItem: CartElement = {
        product,
        quantity: 1
      }
      const newSelectedItems = [...selectedItems, newItem]
      setSelectedItems(newSelectedItems)
      showNotification(`${product.name} added to cart`, 'success')
    }
  }

  const onSetQuantity = (product: Product, quantity: number) => {
    const updatedItems = selectedItems.map(item => {
      if (item.product.id === product.id) {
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
      showNotification(`Cannot process payment: ${e.message || 'Unknown error'}`, 'error')
    })
  }

  const calculateTotal = () => {
    return selectedItems.reduce((acc, item) => {
      const price = parseFloat(item.product.price || '0')
      return acc + (price * item.quantity)
    }, 0).toFixed(2)
  }

  const calculateCartItems = () => {
    return selectedItems.reduce((acc, item) => acc + item.quantity, 0)
  }

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* Connection Status */}
      <Box sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        mb: 3,
        flexWrap: 'wrap',
        gap: 2
      }}>
        <Typography variant="h4" component="h1">
          {isCart ? 'Your Shopping Cart' : 'Available Products'}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{
            width: 12,
            height: 12,
            borderRadius: '50%',
            bgcolor: wsConnected ? 'success.main' : 'error.main',
            animation: wsConnected ? 'pulse 2s infinite' : 'none',
            '@keyframes pulse': {
              '0%': { opacity: 1 },
              '50%': { opacity: 0.5 },
              '100%': { opacity: 1 }
            }
          }} />
          <Typography variant="caption" color="text.secondary">
            {wsConnected ? 'Live Updates Connected' : 'Offline Mode'}
          </Typography>
        </Box>
      </Box>

      {/* Product List or Cart */}
      {isCart ? (
        <>
          <Button
            variant="outlined"
            onClick={gotoProducts}
            sx={{ mb: 3 }}
          >
            ← Back to Products
          </Button>

          <Stack spacing={3}>
            {selectedItems.map((item) => (
              <ProductCard
                key={`${item.product.id}_cart`}
                product={item.product}
                quantity={item.quantity}
                onSetQuantity={onSetQuantity}
              />
            ))}
          </Stack>

          {selectedItems.length > 0 ? (
            <Box sx={{
              mt: 4,
              p: 3,
              border: 1,
              borderColor: 'divider',
              borderRadius: 2,
              bgcolor: 'background.default'
            }}>
              <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 2
              }}>
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Order Summary
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {selectedItems.length} item{selectedItems.length !== 1 ? 's' : ''} in cart
                  </Typography>
                </Box>

                <Box sx={{ textAlign: 'right' }}>
                  <Typography variant="h5" color="primary" gutterBottom>
                    Total: {calculateTotal()} RON
                  </Typography>
                  <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    onClick={onBuy}
                    sx={{ minWidth: 150 }}
                  >
                    Proceed to Payment
                  </Button>
                </Box>
              </Box>
            </Box>
          ) : (
            <Box sx={{
              textAlign: 'center',
              py: 8,
              border: 1,
              borderColor: 'divider',
              borderRadius: 2
            }}>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Your cart is empty
              </Typography>
              <Button
                variant="contained"
                onClick={gotoProducts}
                sx={{ mt: 2 }}
              >
                Browse Products
              </Button>
            </Box>
          )}
        </>
      ) : (
        <>
          <Stack spacing={3}>
            {items.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onAddToCart={onAddToCart}
              />
            ))}
          </Stack>

          <Box sx={{
            position: 'sticky',
            bottom: 16,
            mt: 4,
            p: 2,
            border: 1,
            borderColor: 'divider',
            borderRadius: 2,
            bgcolor: 'background.paper',
            boxShadow: 3,
            zIndex: 1000
          }}>
            <Box sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 2
            }}>
              <Box>
                <Typography variant="body1" fontWeight={500}>
                  Items in cart: {calculateCartItems()}
                </Typography>
                {selectedItems.length > 0 && (
                  <Typography variant="body2" color="text.secondary">
                    Total: {calculateTotal()} RON
                  </Typography>
                )}
              </Box>

              <Button
                variant="contained"
                color="primary"
                onClick={gotoCart}
                disabled={selectedItems.length === 0}
                sx={{ minWidth: 150 }}
              >
                View Cart ({selectedItems.length})
              </Button>
            </Box>
          </Box>
        </>
      )}

      {/* Notifications */}
      <Snackbar
        open={notification.open}
        autoHideDuration={3000}
        onClose={handleNotificationClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={handleNotificationClose}
          severity={notification.severity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {notification.message}
        </Alert>
      </Snackbar>
    </Box>
  )
}