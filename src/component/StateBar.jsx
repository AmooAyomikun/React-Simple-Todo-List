import React from 'react'

const StateBar = (props) => {
    const total = props.todos.length
    const done = props.todos.filter((todo) => {
        return todo.completed === true
    }).length
    const remaining = total - done
  return (
    <div className='stats-bar'>
        <div className="stat-card">
            <p>Total: {total}</p>
        </div>
        <div className="stat-card">
            <p>Done: {done}</p>
        </div>
        <div className="stat-card">
            <p>Remaining: {remaining}</p>
        </div>
    </div>
  )
}

export default StateBar