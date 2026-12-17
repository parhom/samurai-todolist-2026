import { selectThemeMode } from "@/app/app-slice"
import { useAppSelector } from "@/common/hooks"
import { getTheme } from "@/common/theme"
import Button from "@mui/material/Button"
import Checkbox from "@mui/material/Checkbox"
import FormControl from "@mui/material/FormControl"
import FormControlLabel from "@mui/material/FormControlLabel"
import FormGroup from "@mui/material/FormGroup"
import FormLabel from "@mui/material/FormLabel"
import Grid from "@mui/material/Grid"
import TextField from "@mui/material/TextField"
import { Controller, type SubmitHandler, useForm } from "react-hook-form"

export const Login = () => {
  const themeMode = useAppSelector(selectThemeMode)

  const theme = getTheme(themeMode)

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<LoginInputs>({ defaultValues: { login: "", password: "", rememberMe: false } })

  const onSubmit: SubmitHandler<LoginInputs> = (data) => {
    console.log(data)
    reset()
  }

  return (
    <Grid container sx={{ justifyContent: "center" }}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormControl>
          <FormLabel>
            <p>
              Login and password are set in
              <a
                style={{ color: theme.palette.primary.main, marginLeft: "5px" }}
                href="https://apihub.it-incubator.io/ru"
                target="_blank"
                rel="noreferrer"
              >
                APIHub
              </a>
            </p>
            <p>APIHub → Trelly API → settings → Basic authentication</p>
          </FormLabel>
          <FormGroup>
            <Controller
              name="login"
              control={control}
              rules={{
                required: "Login is required",
                minLength: {
                  value: 3,
                  message: "Login must be at least 3 characters long",
                },
              }}
              render={({ field, fieldState: { error } }) => (
                <TextField label="Login" margin="normal" error={!!error} helperText={error?.message} {...field} />
              )}
            />
            <Controller
              name="password"
              control={control}
              rules={{
                required: "Password is required",
                minLength: {
                  value: 3,
                  message: "Password must be at least 3 characters long",
                },
              }}
              render={({ field, fieldState: { error } }) => (
                <TextField label="Password" margin="normal" error={!!error} helperText={error?.message} {...field} />
              )}
            />
            <FormControlLabel
              label="Remember me"
              control={
                <Controller
                  name={"rememberMe"}
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <Checkbox onChange={(e) => onChange(e.target.checked)} checked={value} />
                  )}
                />
              }
            />
            <Button type="submit" variant="contained" color="primary">
              Login
            </Button>
          </FormGroup>
        </FormControl>
      </form>
    </Grid>
  )
}

type LoginInputs = {
  login: string
  password: string
  rememberMe: boolean
}
