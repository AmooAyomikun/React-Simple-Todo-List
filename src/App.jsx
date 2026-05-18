import React from 'react'
import StateBar from './component/StateBar'
import TodoInput from './component/TodoInput'
import FilterBar from './component/FilterBar'
import TodoItem from './component/TodoItem'
import TodoList from './component/TodoList'

const App = () => {
  const [todos, setTodos] = React.useState(() => {
    const savedTodos = localStorage.getItem("todos")
    return savedTodos ? JSON.parse(savedTodos) : []
  })

  React.useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  const [inputValue, setInputValue] = React.useState("")
  const [filter, setFilter] = React.useState("All")

  function handleAdd(){
    if(inputValue.trim() === ""){
      return
    }

    const newTodos = {
      id: Date.now(),
      text: inputValue,
      completed: false
    }

    setTodos([...todos, newTodos])

    setInputValue("")
  }

  function handleDelete(id){
    const updatedTodos = todos.filter((todo) => {
      return todo.id !== id
    })

    setTodos(updatedTodos)
  }

  function handleToggle(id){
    const updatedTodos = todos.map((todo) => {
      if(todo.id === id){
        return {
          ...todo,
          completed: !todo.completed
        }
      }else {
        return todo
      }
    })

    setTodos(updatedTodos)
  }

  function handleFilterChange(value){
    setFilter(value)
  }

  function handleInputChange(value){
    setInputValue(value)
  }

  return (
    <div className='app'>
      <header className='header'>
        My tasks
        <span>Stay on top of your day</span>
      </header>
      <StateBar todos = {todos} />
      <TodoInput inputValue = {inputValue} onAdd ={handleAdd} onInputChange = {handleInputChange} />
      <FilterBar filter = {filter} onFilterChange = {handleFilterChange} />
      <TodoList todos = {todos} filter = {filter} onToggle = {handleToggle} onDelete = {handleDelete} />
    </div>
  )
}

export default App