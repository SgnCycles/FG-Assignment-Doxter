import { Dayjs } from 'dayjs';

export type TodosType = {
  id: number,
  text: string,
  startTime: string | null,
  endTime: string | null,
  notes: string,
  completed: boolean
}

export type TodoProps = {
  todo: {
    id: number,
    text: string,
    startTime: string | null,
    endTime: string | null,
    notes: string | null,
    completed: boolean
  }
  completeTodo: (id:number) => void
  deleteTodo: (id:number) => void
}

export type TaskTableProps = {
  todos: TodosType[]
  completeTodo: (id:number) => void
  deleteTodo: (id:number) => void
}

export type TimePickerProps = {
  startTime: Dayjs | null,
  endTime: Dayjs | null,
  onStartChange: (value:Dayjs | null) => void,
  onEndChange: (value:Dayjs | null) => void
}