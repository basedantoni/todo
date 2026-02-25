import { Trash2 } from 'lucide-react'

export interface Todo {
  id: number
  title: string
  completed: boolean
  createdAt: Date | null
}

interface TodoItemProps {
  todo: Todo
  onToggle: (id: number, completed: boolean) => void
  onDelete: (id: number) => void
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg p-4 shadow-sm group">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id, !todo.completed)}
        className="w-5 h-5 rounded border-gray-300 text-blue-600 cursor-pointer accent-blue-600"
        aria-label={`Mark "${todo.title}" as ${todo.completed ? 'incomplete' : 'complete'}`}
      />
      <span
        className={`flex-1 text-gray-800 ${todo.completed ? 'line-through text-gray-400' : ''}`}
      >
        {todo.title}
      </span>
      <button
        onClick={() => onDelete(todo.id)}
        className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-all p-1 rounded"
        aria-label={`Delete "${todo.title}"`}
      >
        <Trash2 size={16} />
      </button>
    </li>
  )
}
