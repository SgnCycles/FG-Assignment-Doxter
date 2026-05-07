import type { TodoProps } from '../../Types/types'
import { Checkbox, TableRow, TableCell } from '@mui/material'
import DeleteForeverIcon from '@mui/icons-material/DeleteForever'

const ToDoTask = ({todo, completeTodo, deleteTodo}:TodoProps) => {

  return (
    <TableRow sx={(appTheme) => ({backgroundColor: todo.completed ? appTheme.palette.primary.light : 'transparent', textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? appTheme.palette.primary.contrastText : ''})}>
      <TableCell sx={{p: 0}}>
        <Checkbox sx={(appTheme) => ({'&.Mui-checked': {color: appTheme.palette.primary.contrastText}})} onChange={() => {completeTodo(todo.id)}}/>
      </TableCell>
      <TableCell sx={{p: 0,}}>
        <DeleteForeverIcon sx={(appTheme) => ({color: todo.completed ? appTheme.palette.primary.contrastText : appTheme.palette.primary.light, cursor:'pointer', mt: 0.5})} onClick={() => {deleteTodo(todo.id)}}/>
      </TableCell>
      <TableCell sx={{textDecoration: 'inherit', color: 'inherit', whiteSpace: 'normal', wordBreak: 'break-word', paddingLeft: 0}}>{todo.text}</TableCell>
      <TableCell align='right' sx={{textDecoration: 'inherit', color: 'inherit'}}>{todo.startTime}</TableCell>
      <TableCell sx={{textDecoration: 'inherit', color: 'inherit'}}>{todo.endTime}</TableCell>
      <TableCell sx={{textDecoration: 'inherit', color: 'inherit', whiteSpace: 'normal', wordBreak: 'break-word', paddingLeft: 0}}>{todo.notes}</TableCell>
    </TableRow>
  )
}

export default ToDoTask