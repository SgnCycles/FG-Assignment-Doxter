import type { TodoProps } from '../../Types/types'
import { Checkbox, TableRow, TableCell } from '@mui/material'
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';

const ToDoTask = ({todo, completeTodo, deleteTodo}:TodoProps) => {
  return (
    <TableRow sx={{textDecoration: todo.completed ? 'line-through' : 'none', backgroundColor: todo.completed ? 'green' : 'none',}}>
      <TableCell sx={{p: 0}}>
        <Checkbox color="success" checked={todo.completed} onChange={() => {completeTodo(todo.id)}}/>
      </TableCell>
      <TableCell sx={{p: 0,}}>
        <DeleteForeverIcon onClick={() => {deleteTodo(todo.id)}}/>
      </TableCell>
      <TableCell>{todo.text}</TableCell>
      <TableCell>{todo.startTime}</TableCell>
      <TableCell>{todo.endTime}</TableCell>
      <TableCell>{todo.notes}</TableCell>
    </TableRow>
  )
}

export default ToDoTask