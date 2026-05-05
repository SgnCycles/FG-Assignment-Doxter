
import Paper from '@mui/material/Paper';
import {Table, TableBody, Typography, TableContainer, TableHead, TableRow, TableCell} from '@mui/material';
import type { TaskTableProps } from './types'
import ToDoTask from '../ToDoTask'

interface Column {
  id: 'done'| 'delete' | 'task' | 'start' | 'end' | 'address';
  label: string;
  minWidth?: number,
  align?: 'right' | 'left';
  format?: (value: number) => string;
}

const columns: readonly Column[] = [
  { 
    id: 'done',
    label: 'Done',
    minWidth: 10,
  },
  { 
    id: 'delete',
    label: 'Delete',
    minWidth: 10,
  },
  { 
    id: 'task',
    label: 'Task',
    minWidth: 200,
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
    id: 'address',
    label: 'Address',
    align: 'left',
    minWidth: 170,
  },
];

const TaskTable = ({completeTodo, deleteTodo, todos}:TaskTableProps) => {
  return (
    <Paper sx={{ width: '100%', overflow: 'hidden' }}>
      <Typography variant="h2" sx={{ fontSize: 38 }}>To Do's</Typography>
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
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
    </Paper>
  );
}

export default TaskTable