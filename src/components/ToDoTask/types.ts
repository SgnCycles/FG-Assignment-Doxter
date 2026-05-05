export type TodoProps = {
  todo: {
    id: number,
    text: string,
    startTime: string | null,
    endTime: string | null,
    address: string | null,
    completed: boolean
  }
  completeTodo: (id:number) => void
  deleteTodo: (id:number) => void
}