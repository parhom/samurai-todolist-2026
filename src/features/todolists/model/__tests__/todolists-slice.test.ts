import type { Todolist } from "@/features/todolists/api/todolistsApi.types"
import { expect, test, beforeEach } from "vitest"
import {
  changeTodolistFilterAC,
  changeTodolistTitleTC,
  createTodolistTC,
  deleteTodolistTC,
  todolistsReducer,
} from "../todolists-slice.ts"
import { nanoid } from "@reduxjs/toolkit"

let todolistId1: string
let todolistId2: string
let startState: Todolist[] = []

beforeEach(() => {
  todolistId1 = nanoid()
  todolistId2 = nanoid()

  startState = [
    { id: todolistId1, title: "What to learn", addedAt: "", order: 0, filter: "all" },
    { id: todolistId2, title: "What to buy", addedAt: "", order: 0, filter: "all" },
  ]
})

test("correct todolist should be deleted", () => {
  const endState = todolistsReducer(
    startState,
    deleteTodolistTC.fulfilled({ id: todolistId1 }, "requestId", { id: todolistId1 }),
  )

  expect(endState.length).toBe(1)
  expect(endState[0].id).toBe(todolistId2)
})

test("correct todolist should be created", () => {
  const newTodolist = {
    id: "new",
    title: "New todolist",
    addedAt: "string",
    order: 0,
  }
  const endState = todolistsReducer(
    startState,
    createTodolistTC.fulfilled({ todolist: newTodolist }, "requestId", newTodolist),
  )

  expect(endState.length).toBe(3)
  expect(endState[2].title).toBe(newTodolist.title)
})

test("correct todolist should change its title", () => {
  const title = "New title"

  const endState = todolistsReducer(
    startState,
    changeTodolistTitleTC.fulfilled({ id: todolistId2, title }, "requestId", { id: todolistId2, title }),
  )

  expect(endState[0].title).toBe("What to learn")
  expect(endState[1].title).toBe(title)
})

test("correct todolist should change its filter", () => {
  const filter = "completed"
  const endState = todolistsReducer(startState, changeTodolistFilterAC({ id: todolistId2, filter }))

  expect(endState[0].filter).toBe("all")
  expect(endState[1].filter).toBe(filter)
})
