import type { TodosType } from '../../Types/types'

export type TaskTableProps = {
  todos: TodosType[]
  completeTodo: (id:number) => void
  deleteTodo: (id:number) => void
}