import { Table, TableBody, Typography, TableContainer, TableHead, TableRow, TableCell, Box, Paper } from '@mui/material'
import type { TaskTableProps } from '../../Types/types'
import ToDoTask from '../ToDoTask'
import MobileToDoTask from '../MobileToDoTask'

interface Column {
  id: 'done'| 'delete' | 'task' | 'start' | 'end' | 'notes';
  label: string;
  width?: number,
  align?: 'right' | 'left',
  paddingLeft?: number,
  paddingRight?: number,
  format?: (value: number) => string;
}

const columns: readonly Column[] = [
  { 
    id: 'done',
    label: '',
    width: 10,
  },
  { 
    id: 'delete',
    label: '',
    width: 10,
  },
  { 
    id: 'task',
    label: 'Task',
    width: 400,
    paddingLeft: 0,
  },
  {
    id: 'start',
    label: 'Start',
    width: 10,
    align: 'right',
  },
  {
    id: 'end',
    label: 'End',
    width: 10,
    align: 'left',
  },
  { 
    id: 'notes',
    label: 'Notes',
    align: 'left',
    width: 500,
    paddingLeft: 0,
  },
];

const TaskTable = ({completeTodo, deleteTodo, todos}:TaskTableProps) => {
  
  return (
    <Paper elevation={4} sx={{width: '100%', overflow: 'hidden' }}>
      <Typography variant='h2' sx={{ fontSize: {xs: 24, sm: 38}, p: 2 }}>To Do's</Typography>
      <TableContainer sx={{ display: {xs: 'none', sm: 'block'}}}>
        <Table stickyHeader aria-label='sticky table'>
          <TableHead >
            <TableRow>
              {columns && columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ width: column.width, paddingLeft: column.paddingLeft, paddingRight: column.paddingRight }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {todos && todos.map((todo) => (
              <ToDoTask key={todo.id} todo={todo} completeTodo={completeTodo} deleteTodo={deleteTodo}/>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Box sx={{ display: {xs: 'block', sm: 'none'}}}>
        {todos && todos.map((todo) => (
          <MobileToDoTask key={todo.id} todo={todo} completeTodo={completeTodo} deleteTodo={deleteTodo}/>
        ))}
      </Box>
    </Paper>
  );
}

export default TaskTable