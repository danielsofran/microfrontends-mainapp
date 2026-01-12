import { useEffect, useState } from "react"
import type { User } from "../models/user.ts"
import { userService } from "../service/entities/user.ts"
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Modal,
  Paper,
  Typography
} from "@mui/material"

import { Add } from "@mui/icons-material"
// @ts-ignore
import { UserForm } from "users-app/UserForm"
// @ts-ignore
import { UserList } from "users-app/UserList"

export const UsersPage = () => {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState<'view' | 'edit' | 'add'>('view')
  const [selectedUser, setSelectedUser] = useState<User | undefined>()
  const [error, setError] = useState<string>('')

  useEffect(() => {
    loadUsers()
  }, [])

  const loadUsers = async () => {
    setLoading(true)
    setError('')
    try {
      const users = await userService.getAll()
      setUsers(users)
    } catch (err: any) {
      setError('Failed to load users')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleViewDetails = (user: User) => {
    setSelectedUser(user)
    setModalMode('view')
    setModalOpen(true)
  }

  const handleEdit = (user: User) => {
    setSelectedUser(user)
    setModalMode('edit')
    setModalOpen(true)
  }

  const handleAddNew = () => {
    setSelectedUser(undefined)
    setModalMode('add')
    setModalOpen(true)
  }

  const handleDelete = async (user: User) => {
    if (window.confirm(`Are you sure you want to delete user "${user.firstName} ${user.lastName}"?`)) {
      try {
        if (user.id) {
          await userService.delete(user.id)
          setUsers(prev => prev.filter(u => u.id !== user.id))
          setModalOpen(false)
        }
      } catch (err: any) {
        alert('Failed to delete user')
        console.error(err)
      }
    }
  }

  const handleSave = async (userData: User) => {
    try {
      let savedUser: User

      if (modalMode === 'add') {
        savedUser = await userService.create(userData)
        setUsers(prev => [...prev, savedUser])
      } else if (modalMode === 'edit' && selectedUser?.id) {
        // If password is empty in edit mode, don't send it
        const dataToUpdate = !userData.password
          ? { ...userData, password: undefined }
          : userData

        savedUser = await userService.patch(selectedUser.id, dataToUpdate)
        setUsers(prev => prev.map(u => u.id === selectedUser.id ? savedUser : u))
      } else {
        throw new Error('Invalid operation')
      }

      setSelectedUser(savedUser)
      setModalMode('view')
    } catch (err: any) {
      console.error(err)
      throw new Error(err.message || 'Failed to save user')
    }
  }

  const handleCloseModal = () => {
    setModalOpen(false)
    setSelectedUser(undefined)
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
          Users Management
        </Typography>

        <Button
          variant="contained"
          color="success"
          startIcon={<Add />}
          sx={{ py: 1, px: 3 }}
          onClick={handleAddNew}
        >
          Add New User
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
        ) : users.length === 0 ? (
          <Paper sx={{ p: 8, textAlign: 'center', borderRadius: 2 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No users found
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Get started by adding your first user
            </Typography>
            <Button
              variant="contained"
              color="primary"
              startIcon={<Add />}
              onClick={handleAddNew}
            >
              Add First User
            </Button>
          </Paper>
        ) : (
          <UserList
            users={users}
            onViewDetails={handleViewDetails}
            onEdit={handleEdit}
            onDelete={(user: User) => handleDelete(user)}
            onAddNew={handleAddNew}
          />
        )}
      </Container>

      <Modal
        open={modalOpen}
        onClose={handleCloseModal}
        aria-labelledby="user-modal-title"
        aria-describedby="user-modal-description"
      >
        <UserForm
          user={selectedUser}
          mode={modalMode}
          onClose={handleCloseModal}
          onSave={handleSave}
          onDelete={modalMode === 'view' ? handleDelete : undefined}
        />
      </Modal>
    </Box>
  )
}