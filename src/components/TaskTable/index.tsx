import { Table, TableBody, Typography, TableContainer, TableHead, TableRow, TableCell, Box, Paper } from '@mui/material';
import type { TaskTableProps } from '../../Types/types'
import ToDoTask from '../ToDoTask'
import MobileToDoTask from '../MobileToDoTask';

interface Column {
  id: 'done'| 'delete' | 'task' | 'start' | 'end' | 'notes';
  label: string;
  minWidth?: number,
  maxWidth?: number,
  align?: 'right' | 'left';
  format?: (value: number) => string;
}

const columns: readonly Column[] = [
  { 
    id: 'done',
    label: '',
  },
  { 
    id: 'delete',
    label: '',
  },
  { 
    id: 'task',
    label: 'Task',
    minWidth: 400,
  },
  {
    id: 'start',
    label: 'Start',
    minWidth: 30,
    align: 'left',
  },
  {
    id: 'end',
    label: 'End',
    minWidth: 30,
   align: 'left',
  },
  { 
    id: 'notes',
    label: 'Notes',
    align: 'left',
    minWidth: 170,
  },
];

const TaskTable = ({completeTodo, deleteTodo, todos}:TaskTableProps) => {
  
  return (
    <Paper elevation={4} sx={{width: '100%', overflow: 'hidden' }}>
      <Typography variant="h2" sx={{ fontSize: {xs: 24, sm: 38}, p: 2 }}>To Do's</Typography>
      <TableContainer sx={{ display: {xs: 'none', sm: 'block'}, maxHeight: 440 }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead >
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ minWidth: column.minWidth }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {todos.map((todo) => (
              <ToDoTask key={todo.id} todo={todo} completeTodo={completeTodo} deleteTodo={deleteTodo}/>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Box sx={{ display: {xs: 'block', sm: 'none'}}}>
        {todos.map((todo) => (
          <MobileToDoTask key={todo.id} todo={todo} completeTodo={completeTodo} deleteTodo={deleteTodo}/>
        ))}
      </Box>
    </Paper>
  );
}

export default TaskTable