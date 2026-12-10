import { TaskPriority, TaskStatus } from "@/common/enums/enums"
import { beforeEach, expect, test } from "vitest"
import { tasksSlice, tasksReducer, deleteTaskTC, createTaskTC, type TasksState, updateTaskTC } from "../tasks-slice.ts"
import { createTodolistTC, deleteTodolistTC } from "../todolists-slice.ts"

let startState: TasksState = {}

const taskDefaultValues = {
  deadline: null,
  addedAt: "",
  updatedAt: "",
  startDate: null,
  priority: TaskPriority.Low,
  order: 0,
}

beforeEach(() => {
  startState = {
    todolistId1: [
      {
        id: "1",
        title: "CSS",
        status: TaskStatus.New,
        todolistId: "todolistId1",
        ...taskDefaultValues,
      },
      {
        id: "2",
        title: "JS",
        status: TaskStatus.Completed,
        todolistId: "todolistId1",
        ...taskDefaultValues,
      },
      {
        id: "3",
        title: "React",
        status: TaskStatus.New,
        todolistId: "todolistId1",
        ...taskDefaultValues,
      },
    ],
    todolistId2: [
      {
        id: "1",
        title: "bread",
        status: TaskStatus.New,
        todolistId: "todolistId2",
        ...taskDefaultValues,
      },
      {
        id: "2",
        title: "milk",
        status: TaskStatus.Completed,
        todolistId: "todolistId2",
        ...taskDefaultValues,
      },
      {
        id: "3",
        title: "tea",
        status: TaskStatus.New,
        todolistId: "todolistId2",
        ...taskDefaultValues,
      },
    ],
  }
})

test("array should be created for new todolist", () => {
  const newTodolist = {
    id: "new",
    title: "New todolist",
    addedAt: "string",
    order: 0,
  }
  const endState = tasksReducer(
    startState,
    createTodolistTC.fulfilled({ todolist: newTodolist }, "requestId", newTodolist),
  )

  const keys = Object.keys(endState)
  const newKey = keys.find((k) => k !== "todolistId1" && k !== "todolistId2")
  if (!newKey) {
    throw Error("New key should be added")
  }

  expect(keys.length).toBe(3)
  expect(endState[newKey]).toEqual([])
})

test("property with todolistId should be deleted", () => {
  const endState = tasksReducer(
    startState,
    deleteTodolistTC.fulfilled({ id: "todolistId2" }, "requestId", { id: "todolistId2" }),
  )

  const keys = Object.keys(endState)

  expect(keys.length).toBe(1)
  expect(endState["todolistId2"]).not.toBeDefined()
  // or
  expect(endState["todolistId2"]).toBeUndefined()
})

test("correct task should be deleted", () => {
  const endState = tasksReducer(
    startState,
    deleteTaskTC.fulfilled({ todolistId: "todolistId2", taskId: "2" }, "requestId", {
      todolistId: "todolistId2",
      taskId: "2",
    }),
  )

  expect(endState).toEqual({
    todolistId1: [
      {
        id: "1",
        title: "CSS",
        status: TaskStatus.New,
        todolistId: "todolistId1",
        ...taskDefaultValues,
      },
      {
        id: "2",
        title: "JS",
        status: TaskStatus.Completed,
        todolistId: "todolistId1",
        ...taskDefaultValues,
      },
      {
        id: "3",
        title: "React",
        status: TaskStatus.New,
        todolistId: "todolistId1",
        ...taskDefaultValues,
      },
    ],
    todolistId2: [
      {
        id: "1",
        title: "bread",
        status: TaskStatus.New,
        todolistId: "todolistId2",
        ...taskDefaultValues,
      },
      {
        id: "3",
        title: "tea",
        status: TaskStatus.New,
        todolistId: "todolistId2",
        ...taskDefaultValues,
      },
    ],
  })
})

test("correct task should be created at correct array", () => {
  const newTask = {
    id: "string",
    todolistId: "todolistId2",
    title: "juice",
    status: 0,
    priority: 0,
    startDate: null,
    deadline: null,
    order: 0,
    addedAt: "string",
    updatedAt: "string",
  }
  const endState = tasksReducer(
    startState,
    createTaskTC.fulfilled({ task: newTask }, "requestId", {
      todolistId: "todolistId2",
      title: "juice",
    }),
  )

  expect(endState.todolistId1.length).toBe(3)
  expect(endState.todolistId2.length).toBe(4)
  expect(endState.todolistId2[0].id).toBeDefined()
  expect(endState.todolistId2[0].title).toBe("juice")
  expect(endState.todolistId2[0].status).toBe(0)
})

test("correct task should change its status", () => {
  const endState = tasksReducer(
    startState,
    updateTaskTC.fulfilled({ task: { ...startState.todolistId2[1], status: TaskStatus.New } }, "requestId", {
      todolistId: "todolistId2",
      taskId: "2",
      domainModel: { status: TaskStatus.New },
    }),
  )

  expect(endState.todolistId1[1].status).toBe(TaskStatus.Completed)
  expect(endState.todolistId2[1].status).toBe(TaskStatus.New)
})

test("correct task should change its title", () => {
  const endState = tasksReducer(
    startState,
    updateTaskTC.fulfilled({ task: { ...startState.todolistId2[1], title: "limon" } }, "requestId", {
      todolistId: "todolistId2",
      taskId: "2",
      domainModel: { title: "limon" },
    }),
  )

  expect(endState.todolistId1[1].title).toBe("JS")
  expect(endState.todolistId2[1].title).toBe("limon")
})
