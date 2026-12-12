import { TaskStatus } from "@/common/enums/enums"
import { useAppDispatch } from "@/common/hooks"
import type { DomainTask } from "@/features/todolists/api/tasksApi.types"
import type { DomainTodolist } from "@/features/todolists/model/todolists-slice"
import ListItem from "@mui/material/ListItem"
import Checkbox from "@mui/material/Checkbox"
import { EditableSpan } from "@/common/components/EditableSpan/EditableSpan.tsx"
import IconButton from "@mui/material/IconButton"
import DeleteIcon from "@mui/icons-material/Delete"
import { ChangeEvent } from "react"
import { deleteTaskTC, updateTaskTC } from "@/features/todolists/model/tasks-slice.ts"
import { getListItemSx } from "@/features/todolists/ui/Todolists/TodolistItem/Tasks/TaskItem/TaskItem.styles.ts"

type TaskItemProps = {
  task: DomainTask
  todolist: DomainTodolist
}

export const TaskItem = ({ task, todolist }: TaskItemProps) => {
  const dispatch = useAppDispatch()

  const changeTaskStatus = (event: ChangeEvent<HTMLInputElement>) => {
    const newStatusValue = event.currentTarget.checked
    dispatch(
      updateTaskTC({
        todolistId: todolist.id,
        taskId: task.id,
        domainModel: { status: newStatusValue ? TaskStatus.Completed : TaskStatus.New },
      }),
    )
  }
  const changeTaskTitle = (title: string) => {
    dispatch(updateTaskTC({ todolistId: todolist.id, taskId: task.id, domainModel: { title } }))
  }
  const deleteTask = () => {
    dispatch(deleteTaskTC({ todolistId: todolist.id, taskId: task.id }))
  }

  const isTodolistStatusLoading = todolist.entityStatus === "loading"

  const isTaskCompleted = task.status === TaskStatus.Completed
  return (
    <ListItem sx={getListItemSx(isTaskCompleted)}>
      <Checkbox checked={isTaskCompleted} onChange={changeTaskStatus} disabled={isTodolistStatusLoading} />
      <EditableSpan value={task.title} onChange={changeTaskTitle} disabled={isTodolistStatusLoading} />
      <IconButton onClick={deleteTask} disabled={isTodolistStatusLoading}>
        <DeleteIcon />
      </IconButton>
    </ListItem>
  )
}
