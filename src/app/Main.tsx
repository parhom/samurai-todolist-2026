import { useAppDispatch } from "@/common/hooks"
import { createTodolistTC } from "@/features/todolists/model/todolists-slice.ts"
import Container from "@mui/material/Container"
import Grid from "@mui/material/Grid"
import { CreateItemForm } from "@/common/components/CreateItemForm/CreateItemForm.tsx"
import { Todolists } from "@/features/todolists/ui/Todolists/Todolists.tsx"

export const Main = () => {
  const dispatch = useAppDispatch()

  const createTodolist = (title: string) => {
    const action = createTodolistTC(title)
    dispatch(action)
  }

  return (
    <Container fixed maxWidth={"lg"}>
      <Grid container sx={{ mb: "30px" }}>
        <CreateItemForm onCreateItem={createTodolist} />
      </Grid>
      <Grid container spacing={4}>
        <Todolists />
      </Grid>
    </Container>
  )
}
