import {Box, Button, Container, Link, TextField, Typography} from "@mui/material"
import {type FormEvent, useEffect, useState} from "react"
import {login, isTokenExpired} from "../../service/auth"
import {useNavigate} from "react-router-dom"

export const Login = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('accessToken')
    if(!isTokenExpired(token))
      navigate('/home')
    else
      navigate('/login')
  }, [])

  const handleLogin = (e: FormEvent) => {
    e.preventDefault()
    login(email, password).then(() => {
      navigate('/home')
    }).catch(e => {
      alert(JSON.stringify(e))
    })
  }

  return (
    <Container maxWidth="xs">
      <Box sx={{ marginTop: 8, textAlign: 'center' }}>
        <Typography variant="h4" component="h1">
          Login
        </Typography>
        <form onSubmit={handleLogin}>
          <TextField
            margin="normal"
            required
            fullWidth
            label="Email"
            name="email"
            autoComplete="email"
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputLabelProps={{ shrink: true }}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Sign In
          </Button>
        </form>
        <Typography variant="body2" color="textSecondary" align="center">
          Don't have an account?
          <Link
            href="/signup"
            sx={{
              marginLeft: 1,
              fontWeight: 'bold',
              color: 'text.primary',
              textDecoration: 'underline',
              cursor: 'pointer'
            }}
          >
            Sign Up
          </Link>
        </Typography>
      </Box>
    </Container>
  )
}
