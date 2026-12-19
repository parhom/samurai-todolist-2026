import { homeUrl } from "@/common/routing"
import Button from "@mui/material/Button"
import Grid from "@mui/material/Grid"
import { Link } from "react-router"
import styles from "./PageNotFound.module.css"

export const PageNotFound = () => (
  <>
    <h1 className={styles.title}>404</h1>
    <h2 className={styles.subtitle}>page not found</h2>
    <Grid container sx={{ justifyContent: "center" }}>
      <Button component={Link} to={"/" + homeUrl} variant="contained">
        Home
      </Button>
    </Grid>
  </>
)
