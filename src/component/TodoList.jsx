import React from 'react'
import EmptyState from './EmptyState'
import TodoItem from './TodoItem'

const TodoList = (props) => {
    const filteredTodos = props.todos.filter((todo) => {
        if(props.filter === "Active"){
            return !todo.completed
        }

        if(props.filter === "Done"){
            return todo.completed
        }

        return true
    })
  return (
    <div className="todo-list">
        {filteredTodos.length === 0 ? <EmptyState /> : filteredTodos.map((todo) => {
            return <TodoItem key = {todo.id} todo = {todo} onToggle = {props.onToggle} onDelete = {props.onDelete} />
        })}
    </div>
  )
}

export default TodoList