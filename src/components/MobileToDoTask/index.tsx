import { Accordion, AccordionSummary, AccordionDetails, Typography, Checkbox, Stack, Box } from '@mui/material'
import type { TodoProps } from '../../Types/types'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import DeleteForeverIcon from '@mui/icons-material/DeleteForever'

const MobileToDoTask = ({todo, completeTodo, deleteTodo}:TodoProps) => {
  return (
    <div>
      <Accordion sx={(appTheme) => ({textDecoration: todo.completed ? 'line-through' : 'none', backgroundColor: todo.completed ? appTheme.palette.primary.dark : 'transparent', color: todo.completed ? appTheme.palette.primary.contrastText : ''})}>
        <AccordionSummary
          expandIcon={todo.startTime || todo.notes ? <ExpandMoreIcon sx={(appTheme) => ({color: todo.completed ? appTheme.palette.primary.contrastText : ''})} /> : ''}
          aria-controls='panel-content'
          id='panel-header'
          onClick={(e)=>e.stopPropagation}
          sx={{pl: 0, h: 'auto', textDecoration: 'inherit'}}
        >
          <Stack direction='row'>
            <Checkbox sx={(appTheme) => ({color: todo.completed ? appTheme.palette.primary.contrastText : '', '&.Mui-checked': {color: appTheme.palette.primary.contrastText}})}    checked={todo.completed}
              onClick={(e) => e.stopPropagation()}
              onChange={() => completeTodo(todo.id)}/>
            <Box sx={{display: 'flex', alignItems: 'center'}}>
              <DeleteForeverIcon sx={(appTheme) => ({color: todo.completed ? appTheme.palette.primary.contrastText : '',})}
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
          <Stack sx={(appTheme) => ({color: todo.completed ? appTheme.palette.primary.contrastText : ''})}>
            {todo.startTime && todo.endTime ? <Typography>Time: {todo.startTime}-{todo.endTime}</Typography> : ''}
            {todo.startTime && !todo.endTime ? <Typography>Time: {todo.startTime}</Typography> : ''}
            {todo.notes ? <Typography sx={{whiteSpace: 'normal', wordBreak: 'break-word'}}>Notes: {todo.notes}</Typography> : ''}
          </Stack>
        </AccordionDetails>
      </Accordion>
    </div>
  );
}

export default MobileToDoTask