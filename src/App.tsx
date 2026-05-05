import { useState, useEffect } from 'react'
import { Typography, Container, Box, TextField, Stack, Button } from '@mui/material'
import { Dayjs } from 'dayjs';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { TodosType } from './Types/types'
import TimePickerContainer from './components/TimePicker'
import TaskTable from './components/TaskTable'
import Footer from './components/Footer'
import CssBaseline from '@mui/material/CssBaseline';
import AddIcon from '@mui/icons-material/Add';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
  },
});

function App() {

  const date = new Date().toLocaleDateString();

  const getIntialStorageState = () => {
    const TodoList = localStorage.getItem("todo-data")
    return TodoList ? JSON.parse(TodoList) : []
  }

  const [input, setInput] = useState<string>("")
  const [startTime, setStartTime] = useState<Dayjs | null>(null)
  const [endTime, setEndTime] = useState<Dayjs | null>(null)
  const [address, setAddress] = useState<string>("")
  const [todos, setTodos] = useState<TodosType[]>(getIntialStorageState)

  useEffect(() => {
    localStorage.setItem("todo-data", JSON.stringify(todos))
  }, [todos])

  const addTodo = () => {
    if(!input.trim()) return
    const newTodo = {
      id: Date.now(),
      text: input,
      startTime: startTime ? startTime.format("HH:mm") : "",
      endTime: endTime ? endTime.format("HH:mm") : "",
      notes: address,
      completed: false
    }
    setTodos((prevTodos) => [...prevTodos, newTodo])
    setInput("")
    setStartTime(null)
    setEndTime(null)
    setAddress("")
  }

  const completeTodo = (id: number) => {
    setTodos(prev => prev.map((todo) => 
      todo.id === id ? {...todo, completed: !todo.completed} : todo))
  }

  const deleteTodo = (id:number) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const removeAllTasks = () => {
    localStorage.clear()
    setTodos([])
  }

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Container>
        <Box sx={{ marginBottom: 2}}>
          <Typography variant="h1" sx={{ fontSize: {xs: 40, sm: 64}, mb: 2, pt: 4 }} align="center">Tasklist for {date}</Typography>
          <Stack>
            <TextField sx={{ marginBottom: 2 }}  id="task input" label="Add Task" variant="outlined" type="text" value={input} onChange={(e) => setInput(e.target.value)}/>
              <Stack direction={{xs: 'column', sm: 'row'}} sx={{ mb: 2}} spacing={2}>
                <TimePickerContainer startTime={startTime} endTime={endTime} onStartChange={setStartTime} onEndChange={setEndTime}/>
                <TextField sx={{ flex: 1 }} id="task notes" label="Add Notes" variant="outlined" type="text" value={address} onChange={(e) => setAddress(e.target.value)}/>
              </Stack>
              <Stack spacing={1}>
                <Button onClick={addTodo} variant="contained">
                  <AddIcon/>Add</Button>
                <Button onClick={removeAllTasks} variant="contained">
                  <DeleteSweepIcon/>Remove All</Button>
              </Stack>
          </Stack >
        </Box>
        <TaskTable deleteTodo={deleteTodo} completeTodo={completeTodo} todos={todos}/>
      </Container>
      <Footer />
    </ThemeProvider>
  )
}

export default App