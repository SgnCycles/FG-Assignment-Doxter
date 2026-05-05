import { Accordion, AccordionSummary, AccordionDetails, Typography, Checkbox, Stack, Box } from '@mui/material';
import type { TodoProps } from '../../Types/types'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';

const MobileToDoTask = ({todo, completeTodo, deleteTodo}:TodoProps) => {
  return (
    <div>
      <Accordion sx={{textDecoration: todo.completed ? 'line-through' : 'none', backgroundColor: todo.completed ? 'green' : 'none',}}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel-content"
          id="panel-header"
          onClick={(e)=>e.stopPropagation}
          sx={{pl: 0, h: 'auto'}}
        >
          <Stack direction="row">
            <Checkbox color="success" checked={todo.completed}
              onClick={(e) => e.stopPropagation()}
              onChange={() => completeTodo(todo.id)}/>
            <Box sx={{display: 'flex', alignItems: 'center'}}>
              <DeleteForeverIcon
                onClick={(e) => {
                e.stopPropagation();
                deleteTodo(todo.id)}}/>
            </Box>
            <Box sx={{display: 'flex', alignItems: 'center', pl:2}}>
              <Typography sx={{whiteSpace: 'normal', wordBreak: 'break-word'}}>{todo.text}</Typography>
            </Box>
          </Stack>
        </AccordionSummary>
        <AccordionDetails>
          <Stack>
            {todo.startTime && todo.startTime ? <Typography>Time: {todo.startTime} - {todo.endTime}</Typography> : ''}
            {todo.notes ? <Typography>Notes: {todo.notes}</Typography> : ''}
          </Stack>
        </AccordionDetails>
      </Accordion>
    </div>
  );
}

export default MobileToDoTask