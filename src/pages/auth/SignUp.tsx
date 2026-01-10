import {Box, Button, Grid, Link, Paper, TextField, Typography} from "@mui/material";
import {Title} from "../../components/core/Title";
import {useState} from "react";
import {type User, defaultUser} from "../../models/user";
import {register} from "../../service/auth";
import {useNavigate} from "react-router-dom";

export const SignUp = () => {
  const navigate = useNavigate()

  const [user, setUser] = useState<User>(defaultUser)
  const [confirmPassword, setConfirmPassword] = useState<string>("")

  const handleChange = (e: any, prop: keyof User) => {
    e.preventDefault()
    const value = e.target.value
    setUser({ ...user, [prop]: value })
  }

  const handleSubmit = () => {
    if (user.password !== confirmPassword) {
      alert("Passwords do not match")
      return
    }
    register(user).then((_response) => {
      navigate('/home')
    }).catch(_err => {
      alert("Error registering user")
    })
  }

  return (
    <Box>
      <Title>Sign Up</Title>
      <Grid container justifyContent="center">
        <Grid item xs={12} sm={8} md={6}>
          <Paper elevation={3} sx={{ padding: 2, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <form>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Email"
                    variant="outlined"
                    type="email"
                    value={user.email}
                    required autoComplete="email"
                    onChange={(e) => handleChange(e, "email")}
                  />
                </Grid>
                <Grid item xs={12}>
                    <TextField
                        fullWidth
                        label="Password"
                        variant="outlined"
                        type="password"
                        value={user.password || ""}
                        onChange={(e) => handleChange(e, "password")}
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextField
                        fullWidth
                        label="Confirm Password"
                        variant="outlined"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="First Name"
                    variant="outlined"
                    autoComplete="given-name"
                    value={user.firstName || ""}
                    onChange={(e) => handleChange(e, "firstName")}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Last Name"
                    variant="outlined"
                    value={user.lastName || ""}
                    autoComplete="family-name"
                    onChange={(e) => handleChange(e, "lastName")}
                  />
                </Grid>
              </Grid>
            </form>
            <Box display="flex" justifyContent="center">
              <Box mt={2}>
                <Button variant="contained" color="primary" onClick={handleSubmit}>Register</Button>
              </Box>
            </Box>
          </Paper>
          <Box mt={2} display="flex" justifyContent="center">
            <Typography variant="body2" color="textSecondary">
              Already have an account?&nbsp;
              <Link href="/login" underline="hover">
                Sign In
              </Link>
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Box>
  )
}
