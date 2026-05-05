import { useState, useEffect } from 'react'
import { Typography, Container, Box, TextField, Stack, Button } from '@mui/material'
import { Dayjs } from 'dayjs';
import type { TodosType } from './Types/types'
import TimePickerContainer from './components/TimePicker'
import TaskTable from './components/TaskTable'
import Footer from './components/Footer'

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
    // alert("To do added")
    const newTodo = {
      id: Date.now(),
      text: input,
      startTime: startTime ? startTime.format("HH:mm") : "",
      endTime: endTime ? endTime.format("HH:mm") : "",
      address: address,
      completed: false
    }
    setTodos((prevTodos) => [...prevTodos, newTodo])
    setInput("")
    setStartTime(null)
    setEndTime(null)
    setAddress("")
  }

  const completeTodo = (id: number) => {
    // console.log(id)
    setTodos(todos.map((todo) => 
      todo.id === id ? {...todo, completed: true} : todo))
  }

  const deleteTodo = (id:number) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  return (
    <Container>
      <Box sx={{ marginBottom: 2 }}>
        <Typography variant="h1" sx={{ fontSize: 48, marginBottom: 2, marginTop: 4 }} align="center">Your To-Do for the day {date}</Typography>
        <Stack>
          <TextField sx={{ marginBottom: 2 }}  id="task input" label="Add Task" variant="outlined" type="text" value={input} onChange={(e) => setInput(e.target.value)}/>
            <Stack direction="row" spacing={2} sx={{ marginBottom: 2 }}>
              <TimePickerContainer startTime={startTime} endTime={endTime} onStartChange={setStartTime} onEndChange={setEndTime}/>
              <TextField sx={{ flex: 1 }} id="task adress" label="Add Address" variant="outlined" type="text" value={address} onChange={(e) => setAddress(e.target.value)}/>
            </Stack>
          <Button onClick={addTodo} variant="contained">Add</Button>
        </Stack >
      </Box>
      <TaskTable deleteTodo={deleteTodo} completeTodo={completeTodo} todos={todos}/>
      <Footer />
    </Container>
  )
}

export default App