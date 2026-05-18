import React from 'react'

const TodoInput = (props) => {
  return (
    <div className="todo-input">
        <input 
              type="text"
              value={props.inputValue} 
              onChange={(e) => props.onInputChange(e.target.value)}
              onKeyDown={(e)=> {
                if(e.key === "Enter"){
                  props.onAdd()
                }
              }}
              />
        <button onClick={props.onAdd}>+ Add</button>
    </div>
  )
}

export default TodoInput