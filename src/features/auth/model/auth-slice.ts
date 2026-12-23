import { setAppStatusAC } from "@/app/app-slice"
import { clearDataAC } from "@/common/actions"
import { AUTH_TOKEN, REFRESH_TOKEN } from "@/common/constants"
import { createAppSlice, handleServerError } from "@/common/utils"
import { authApi } from "@/features/auth/api/authApi"
import type { MeResponse } from "@/features/auth/api/authApi.types"
import type { LoginInputs } from "@/features/auth/lib/schemas"

export const authSlice = createAppSlice({
  name: "auth",
  initialState: {
    isLoggedIn: false,
    userData: {} as MeResponse,
  },
  selectors: {
    selectIsLoggedIn: (state) => state.isLoggedIn,
    selectUserData: (state) => state.userData,
  },
  reducers: (create) => ({
    loginTC: create.asyncThunk(
      async (data: LoginInputs, { dispatch, rejectWithValue }) => {
        try {
          dispatch(setAppStatusAC({ status: "loading" }))
          const res = await authApi.login(data)
          localStorage.setItem(AUTH_TOKEN, res.data.accessToken)
          localStorage.setItem(REFRESH_TOKEN, res.data.refreshToken)
          dispatch(setAppStatusAC({ status: "succeeded" }))
          return { isLoggedIn: true }
        } catch (error) {
          handleServerError(error, dispatch)
          return rejectWithValue(null)
        }
      },
      {
        fulfilled: (state, action) => {
          state.isLoggedIn = action.payload.isLoggedIn
        },
      },
    ),
    logoutTC: create.asyncThunk(
      async (_, { dispatch, rejectWithValue }) => {
        try {
          dispatch(setAppStatusAC({ status: "loading" }))
          await authApi.logout()
          dispatch(setAppStatusAC({ status: "succeeded" }))
          dispatch(clearDataAC())
          localStorage.removeItem(AUTH_TOKEN)
          localStorage.removeItem(REFRESH_TOKEN)
          return { isLoggedIn: false }
        } catch (error) {
          handleServerError(error, dispatch)
          return rejectWithValue(null)
        }
      },
      {
        fulfilled: (state, action) => {
          state.isLoggedIn = action.payload.isLoggedIn
        },
      },
    ),
    initializeAppTC: create.asyncThunk(
      async (_, { dispatch, rejectWithValue }) => {
        try {
          dispatch(setAppStatusAC({ status: "loading" }))
          const res = await authApi.me()
          dispatch(setAppStatusAC({ status: "succeeded" }))
          return { isLoggedIn: true, userData: res.data }
        } catch (error) {
          handleServerError(error, dispatch)
          return rejectWithValue(null)
        }
      },
      {
        fulfilled: (state, action) => {
          state.isLoggedIn = action.payload.isLoggedIn
          state.userData = action.payload.userData
        },
      },
    ),
  }),
})

export const { selectIsLoggedIn, selectUserData } = authSlice.selectors
export const { loginTC, logoutTC, initializeAppTC } = authSlice.actions
export const authReducer = authSlice.reducer
