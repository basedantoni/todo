import { createFileRoute, useRouter } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { eq, desc } from 'drizzle-orm'

import { db } from '#/db/index'
import { todos } from '#/db/schema'
import { TodoItem } from '#/components/TodoItem'
import { AddTodoForm } from '#/components/AddTodoForm'

const getTodos = createServerFn({ method: 'GET' }).handler(async () => {
  return await db.query.todos.findMany({
    orderBy: [desc(todos.createdAt)],
  })
})

const addTodo = createServerFn({ method: 'POST' })
  .inputValidator((data: { title: string }) => data)
  .handler(async ({ data }) => {
    await db.insert(todos).values({ title: data.title })
  })

const toggleTodo = createServerFn({ method: 'POST' })
  .inputValidator((data: { id: number; completed: boolean }) => data)
  .handler(async ({ data }) => {
    await db
      .update(todos)
      .set({ completed: data.completed })
      .where(eq(todos.id, data.id))
  })

const deleteTodo = createServerFn({ method: 'POST' })
  .inputValidator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    await db.delete(todos).where(eq(todos.id, data.id))
  })

export const Route = createFileRoute('/')({
  component: TodoApp,
  loader: async () => await getTodos(),
})

function TodoApp() {
  const router = useRouter()
  const items = Route.useLoaderData()

  const handleAdd = async (title: string) => {
    await addTodo({ data: { title } })
    router.invalidate()
  }

  const handleToggle = async (id: number, completed: boolean) => {
    await toggleTodo({ data: { id, completed } })
    router.invalidate()
  }

  const handleDelete = async (id: number) => {
    await deleteTodo({ data: { id } })
    router.invalidate()
  }

  const remaining = items.filter((t) => !t.completed).length

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-lg mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Todos</h1>
          <p className="text-gray-500 mt-1">
            {remaining} task{remaining !== 1 ? 's' : ''} remaining
          </p>
        </div>

        <AddTodoForm onAdd={handleAdd} />

        <ul className="mt-6 space-y-2">
          {items.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
          {items.length === 0 && (
            <li className="text-center text-gray-400 py-12">
              No todos yet. Add one above!
            </li>
          )}
        </ul>
      </div>
    </div>
  )
}
