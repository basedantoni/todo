import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { AddTodoForm } from './AddTodoForm'

describe('AddTodoForm', () => {
  it('renders a text input and an Add button', () => {
    render(<AddTodoForm onAdd={vi.fn()} />)
    expect(screen.getByRole('textbox', { name: /new todo title/i })).toBeTruthy()
    expect(screen.getByRole('button', { name: /add/i })).toBeTruthy()
  })

  it('disables the submit button when the input is empty', () => {
    render(<AddTodoForm onAdd={vi.fn()} />)
    const button = screen.getByRole('button', { name: /add/i }) as HTMLButtonElement
    expect(button.disabled).toBe(true)
  })

  it('disables the submit button when input contains only whitespace', () => {
    render(<AddTodoForm onAdd={vi.fn()} />)
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '   ' } })
    const button = screen.getByRole('button', { name: /add/i }) as HTMLButtonElement
    expect(button.disabled).toBe(true)
  })

  it('enables the submit button when input has text', () => {
    render(<AddTodoForm onAdd={vi.fn()} />)
    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: 'Buy milk' },
    })
    const button = screen.getByRole('button', { name: /add/i }) as HTMLButtonElement
    expect(button.disabled).toBe(false)
  })

  it('calls onAdd with the trimmed title when submitted', () => {
    const onAdd = vi.fn()
    render(<AddTodoForm onAdd={onAdd} />)
    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: '  Buy milk  ' },
    })
    fireEvent.click(screen.getByRole('button', { name: /add/i }))
    expect(onAdd).toHaveBeenCalledWith('Buy milk')
    expect(onAdd).toHaveBeenCalledTimes(1)
  })

  it('clears the input after a successful submission', () => {
    render(<AddTodoForm onAdd={vi.fn()} />)
    const input = screen.getByRole('textbox') as HTMLInputElement
    fireEvent.change(input, { target: { value: 'Buy milk' } })
    fireEvent.click(screen.getByRole('button', { name: /add/i }))
    expect(input.value).toBe('')
  })

  it('does not call onAdd when the input is empty and form is submitted', () => {
    const onAdd = vi.fn()
    render(<AddTodoForm onAdd={onAdd} />)
    fireEvent.submit(screen.getByRole('form', { name: /add todo/i }))
    expect(onAdd).not.toHaveBeenCalled()
  })
})
