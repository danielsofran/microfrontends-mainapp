import {Typography} from "@mui/material"
import type {ReactNode} from "react"

export const Title = ({children}: {children: ReactNode}) => {
  return (
    <Typography variant="h3" align="center" sx={{my: 3}}>
      {children}
    </Typography>
  )
}
