import type { RequestStatus } from "@/common/types"
import { type AppError, appReducer, changeThemeModeAC, setAppErrorAC, setAppStatusAC, ThemeMode } from "./app-slice.ts"
import { expect, test } from "vitest"

let startState = {
  themeMode: "light" as ThemeMode,
  status: "idle" as RequestStatus,
  error: null as AppError,
}

test("correct switch themeMode", () => {
  const endState = appReducer(startState, changeThemeModeAC({ themeMode: "dark" }))

  expect(endState.themeMode).toBe("dark")
})

test("correct switch status", () => {
  const endState = appReducer(startState, setAppStatusAC({ status: "succeeded" }))

  expect(endState.status).toBe("succeeded")
})

test("correct switch error", () => {
  const endState = appReducer(startState, setAppErrorAC({ error: "Error" }))

  expect(endState.error).toBe("Error")
})
