import {Box, Container, Grid, Stack, Typography, Link as MUILink} from "@mui/material"
import {green} from "@mui/material/colors"
import {ReactNode} from "react"

export const Home = () => {
  return (
    <>
      <Box id="title" width="100%">
        <Container
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            pt: { xs: 3, sm: 5 },
            pb: { xs: 2, sm: 4 },
          }}
        >
          <Stack spacing={2} useFlexGap sx={{ width: { xs: '100%', sm: '70%' } }}>
            <Typography
              variant="h1"
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column',  },
                alignSelf: 'center',
                textAlign: 'center',
                fontSize: 'clamp(3.5rem, 10vw, 4rem)',
              }}
            >
              Welcome to your automatically generated&nbsp;
              <Typography
                component="span"
                variant="h1"
                sx={{
                  fontSize: 'clamp(3rem, 10vw, 4rem)',
                  color: (theme) =>
                    theme.palette.mode === 'light' ? 'primary.main' : 'primary.light',
                }}
              >
                Full Stack Application!
              </Typography>
            </Typography>
            <Typography
              textAlign="center"
              color="text.secondary"
              sx={{ alignSelf: 'center', width: { sm: '100%', md: '80%' } }}
            >
              Explore our codebase and start building your own functionalities.
              Don't forget to checkout documentation from the README files.
            </Typography>
          </Stack>
        </Container>
      </Box>
      <Box id="subtitle" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 4, gap: 1 }}>
        <Typography component="h2" variant="h4" color="text.primary" align="center">
          We've done all the CRUD operations and authentication for you!
        </Typography>
        <Typography component="h2" variant="h5" color="text.secondary" align="center">
          You can start building your own functionalities right away, without worrying about the setup.
        </Typography>
        <Typography component="p" variant="subtitle1" color="text.secondary" align="center">
          The backend is built with Django and Django Rest Framework, while the frontend is built with React and TypeScript, as you ordered.
        </Typography>
      </Box>
    </>
  )
}
