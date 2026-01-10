import { useState } from "react"
import type { User } from "../models/user"
import {
  Box,
  Button,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
  IconButton,
  Alert,
  CircularProgress,
  Divider,
  Grid,
  Paper,
  InputAdornment,
} from "@mui/material"
import {
  Edit,
  Delete,
  Close,
  Save,
  Visibility,
  VisibilityOff,
  Person,
  AdminPanelSettings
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

interface UserFormProps {
  user?: User
  mode: 'view' | 'edit' | 'add'
  onClose: () => void
  onSave: (user: User) => Promise<void>
  onDelete?: (user: User) => Promise<void>
}

export const UserForm = ({ user, mode, onClose, onSave, onDelete }: UserFormProps) => {
  const [formData, setFormData] = useState<User>(
    user || {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      role: 'user'
    }
  )
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>('')

  const isViewMode = mode === 'view'
  const isEditMode = mode === 'edit'
  const isAddMode = mode === 'add'
  const isPasswordRequired = isAddMode || (isEditMode && formData.password)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleRoleChange = (e: any) => {
    setFormData(prev => ({
      ...prev,
      role: e.target.value as "user" | "admin"
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Validation
    if (isPasswordRequired) {
      // if (formData.password.length < 6) {
      //   setError('Password must be at least 6 characters long')
      //   return
      // }
      if (isAddMode && formData.password !== confirmPassword) {
        setError('Passwords do not match')
        return
      }
    }

    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError('Please enter a valid email address')
      return
    }

    setLoading(true)

    try {
      // If edit mode and password field is empty, don't send password
      const dataToSave = isEditMode && !formData.password
        ? { ...formData, password: undefined }
        : formData

      await onSave(dataToSave as User)
      onClose()
    } catch (err: any) {
      setError(err.message || 'Failed to save user')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!user || !onDelete) return

    if (window.confirm(`Are you sure you want to delete user "${user.firstName} ${user.lastName}"?`)) {
      setLoading(true)
      try {
        await onDelete(user)
        onClose()
      } catch (err: any) {
        setError(err.message || 'Failed to delete user')
      } finally {
        setLoading(false)
      }
    }
  }

  return (
    <Box sx={style}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" component="h2">
          {isAddMode && 'Add New User'}
          {isEditMode && `Edit User: ${user?.firstName} ${user?.lastName}`}
          {isViewMode && `User Details: ${user?.firstName} ${user?.lastName}`}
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
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="First Name"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              disabled={isViewMode}
              required
              InputProps={{
                readOnly: isViewMode
              }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Last Name"
              name="lastName"
              value={formData.lastName}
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
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              disabled={isViewMode}
              required
              InputProps={{
                readOnly: isViewMode
              }}
            />
          </Grid>

          {!isViewMode && (
            <>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  required={isPasswordRequired}
                  disabled={isViewMode}
                  helperText={isEditMode ? "Leave empty to keep current password" : "Minimum 6 characters"}
                  InputProps={{
                    readOnly: isViewMode,
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                          disabled={isViewMode}
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>

              {isAddMode && (
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Confirm Password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required={isAddMode}
                    disabled={isViewMode}
                    InputProps={{
                      readOnly: isViewMode,
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            edge="end"
                            disabled={isViewMode}
                          >
                            {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                </Grid>
              )}
            </>
          )}

          <Grid item xs={12}>
            <FormControl fullWidth disabled={isViewMode}>
              <InputLabel>Role</InputLabel>
              <Select
                value={formData.role}
                onChange={handleRoleChange}
                label="Role"
                readOnly={isViewMode}
              >
                <MenuItem value="user">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Person fontSize="small" />
                    <span>User</span>
                  </Box>
                </MenuItem>
                <MenuItem value="admin">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <AdminPanelSettings fontSize="small" />
                    <span>Admin</span>
                  </Box>
                </MenuItem>
              </Select>
            </FormControl>
          </Grid>

          {isViewMode && user && (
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
                    {user.createdAt ? new Date(user.createdAt).toLocaleString() : 'N/A'}
                  </Typography>
                </Paper>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Last Updated
                  </Typography>
                  <Typography variant="body1">
                    {user.updatedAt ? new Date(user.updatedAt).toLocaleString() : 'N/A'}
                  </Typography>
                </Paper>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="caption" color="text.secondary" display="block">
                    User ID
                  </Typography>
                  <Typography variant="body1">
                    {user.id || 'Not saved yet'}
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

          {isViewMode && user && (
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
              {loading ? <CircularProgress size={24} /> : isAddMode ? 'Create User' : 'Save Changes'}
            </Button>
          )}
        </Stack>
      </form>
    </Box>
  )
}