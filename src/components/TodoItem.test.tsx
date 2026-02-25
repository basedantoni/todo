import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { TodoItem } from './TodoItem'

const baseTodo = {
  id: 1,
  title: 'Buy groceries',
  completed: false,
  createdAt: new Date(),
}

describe('TodoItem', () => {
  it('renders the todo title', () => {
    render(<TodoItem todo={baseTodo} onToggle={vi.fn()} onDelete={vi.fn()} />)
    expect(screen.getByText('Buy groceries')).toBeTruthy()
  })

  it('renders an unchecked checkbox when not completed', () => {
    render(<TodoItem todo={baseTodo} onToggle={vi.fn()} onDelete={vi.fn()} />)
    const checkbox = screen.getByRole('checkbox') as HTMLInputElement
    expect(checkbox.checked).toBe(false)
  })

  it('renders a checked checkbox when completed', () => {
    render(
      <TodoItem
        todo={{ ...baseTodo, completed: true }}
        onToggle={vi.fn()}
        onDelete={vi.fn()}
      />,
    )
    const checkbox = screen.getByRole('checkbox') as HTMLInputElement
    expect(checkbox.checked).toBe(true)
  })

  it('applies line-through style when completed', () => {
    render(
      <TodoItem
        todo={{ ...baseTodo, completed: true }}
        onToggle={vi.fn()}
        onDelete={vi.fn()}
      />,
    )
    expect(screen.getByText('Buy groceries').className).toContain('line-through')
  })

  it('does not apply line-through style when not completed', () => {
    render(<TodoItem todo={baseTodo} onToggle={vi.fn()} onDelete={vi.fn()} />)
    expect(screen.getByText('Buy groceries').className).not.toContain(
      'line-through',
    )
  })

  it('calls onToggle with (id, true) when unchecked checkbox is clicked', () => {
    const onToggle = vi.fn()
    render(
      <TodoItem todo={baseTodo} onToggle={onToggle} onDelete={vi.fn()} />,
    )
    fireEvent.click(screen.getByRole('checkbox'))
    expect(onToggle).toHaveBeenCalledWith(1, true)
  })

  it('calls onToggle with (id, false) when checked checkbox is clicked', () => {
    const onToggle = vi.fn()
    render(
      <TodoItem
        todo={{ ...baseTodo, completed: true }}
        onToggle={onToggle}
        onDelete={vi.fn()}
      />,
    )
    fireEvent.click(screen.getByRole('checkbox'))
    expect(onToggle).toHaveBeenCalledWith(1, false)
  })

  it('calls onDelete with the todo id when delete button is clicked', () => {
    const onDelete = vi.fn()
    render(
      <TodoItem todo={baseTodo} onToggle={vi.fn()} onDelete={onDelete} />,
    )
    fireEvent.click(screen.getByRole('button', { name: /delete/i }))
    expect(onDelete).toHaveBeenCalledWith(1)
  })

  it('renders a delete button with an accessible label', () => {
    render(<TodoItem todo={baseTodo} onToggle={vi.fn()} onDelete={vi.fn()} />)
    expect(
      screen.getByRole('button', { name: /delete "Buy groceries"/i }),
    ).toBeTruthy()
  })
})
