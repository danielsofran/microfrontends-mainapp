import { useTheme } from "@emotion/react"
import type { User } from "../models/user"
import {
  Box,
  Card,
  CardContent,
  Chip,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
  useMediaQuery
} from "@mui/material"
import {
  ArrowForward,
  Delete,
  Edit,
  Person,
  AdminPanelSettings,
  Email
} from "@mui/icons-material"

interface UserListProps {
  users: User[]
  onViewDetails: (user: User) => void
  onEdit?: (user: User) => void
  onDelete?: (user: User) => void
  onAddNew?: () => void
}

export const UserList = ({
                           users,
                           onViewDetails,
                           onEdit,
                           onDelete,
                           onAddNew
                         }: UserListProps) => {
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

  const getRoleColor = (role: "user" | "admin") => {
    return role === 'admin' ? 'error' : 'primary'
  }

  // Mobile/Tablet View
  if (isMobile) {
    return (
      <Stack spacing={2}>
        {users.map((user) => (
          <Card
            key={user.id || user.email}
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
            onClick={() => onViewDetails(user)}
          >
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <Box>
                  <Typography variant="h6" component="div" gutterBottom>
                    {user.firstName} {user.lastName}
                  </Typography>
                  <Chip
                    label={user.role}
                    size="small"
                    color={getRoleColor(user.role)}
                    icon={user.role === 'admin' ? <AdminPanelSettings fontSize="small" /> : <Person fontSize="small" />}
                    sx={{ mr: 1 }}
                  />
                </Box>
                <IconButton
                  size="small"
                  onClick={(e) => {
                    e.stopPropagation()
                    onViewDetails(user)
                  }}
                >
                  <ArrowForward fontSize="small" />
                </IconButton>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Email fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {user.email}
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="caption" color="text.secondary">
                  Joined: {formatDate(user.createdAt)}
                </Typography>
                <Box>
                  {onEdit && (
                    <Tooltip title="Edit">
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation()
                          onEdit(user)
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
                          onDelete(user)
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
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Name</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Email</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Role</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Joined Date</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Last Updated</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }} align="center">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((user) => (
            <TableRow
              key={user.id || user.email}
              hover
              sx={{
                cursor: 'pointer',
                '&:hover': {
                  backgroundColor: 'action.hover'
                },
                '&:last-child td, &:last-child th': { border: 0 }
              }}
              onClick={() => onViewDetails(user)}
            >
              <TableCell>
                <Typography variant="body1" fontWeight={500}>
                  {user.firstName} {user.lastName}
                </Typography>
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Email fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body2">
                    {user.email}
                  </Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Chip
                  label={user.role}
                  size="small"
                  color={getRoleColor(user.role)}
                  icon={user.role === 'admin' ? <AdminPanelSettings fontSize="small" /> : <Person fontSize="small" />}
                />
              </TableCell>
              <TableCell>
                <Typography variant="body2" color="text.secondary">
                  {formatDate(user.createdAt)}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body2" color="text.secondary">
                  {formatDate(user.updatedAt)}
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
                          onEdit(user)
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
                          onDelete(user)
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