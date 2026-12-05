import { TaskStatus } from "@/common/enums/enums"
import { useAppDispatch, useAppSelector } from "@/common/hooks"
import { fetchTasksTC, selectTasks } from "@/features/todolists/model/tasks-slice"
import List from "@mui/material/List"

import { TodolistItemProps } from "@/features/todolists/ui/Todolists/TodolistItem/TodolistItem.tsx"
import { TaskItem } from "@/features/todolists/ui/Todolists/TodolistItem/Tasks/TaskItem/TaskItem.tsx"
import { useEffect } from "react"

export const Tasks = ({ todolist }: TodolistItemProps) => {
  const { id, filter } = todolist

  const tasks = useAppSelector(selectTasks)

  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(fetchTasksTC(id))
  }, [])

  const todolistTasks = tasks[id]
  let filteredTasks = todolistTasks
  if (filter == "active") {
    filteredTasks = todolistTasks.filter((task) => task.status === TaskStatus.New)
  }
  if (filter == "completed") {
    filteredTasks = todolistTasks.filter((task) => task.status === TaskStatus.Completed)
  }

  return (
    <>
      {filteredTasks?.length === 0 ? (
        <span> tasks not found </span>
      ) : (
        <List>
          {filteredTasks?.map((task) => {
            return <TaskItem key={task.id} task={task} todolistId={id} />
          })}
        </List>
      )}
    </>
  )
}
