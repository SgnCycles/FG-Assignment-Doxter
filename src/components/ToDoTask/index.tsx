import type { TodoProps } from './types'
import { Checkbox, TableRow, TableCell } from '@mui/material'
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';

const ToDoTask = ({todo, completeTodo, deleteTodo}:TodoProps) => {
  return (
    <TableRow>
      <TableCell>
        <Checkbox onClick={() => {completeTodo(todo.id)}}/>
      </TableCell>
      <TableCell>
        <DeleteForeverIcon onClick={() => {deleteTodo(todo.id)}}/>
      </TableCell>
      <TableCell>{todo.text}</TableCell>
      <TableCell>{todo.startTime}</TableCell>
      <TableCell>{todo.endTime}</TableCell>
      <TableCell>{todo.address}</TableCell>
    </TableRow>
  )
}

export default ToDoTask