import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck } from '@fortawesome/free-solid-svg-icons'
import { faXmark } from '@fortawesome/free-solid-svg-icons'

const TodoItem = (props) => {
  return (
    <div className='todo-item'>
        <div className={props.todo.completed ? "checkbox done" : "checkbox"} onClick={() =>props.onToggle(props.todo.id)}>
            {props.todo.completed && <FontAwesomeIcon icon={faCheck} />}
        </div>
        <span className={props.todo.completed ? "todo-text done" : "todo-text"}>{props.todo.text}</span>
        <button onClick={() => props.onDelete(props.todo.id)}><FontAwesomeIcon icon={faXmark} /></button>
    </div>
  )
}

export default TodoItem