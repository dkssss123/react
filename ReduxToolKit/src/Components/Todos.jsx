import React from 'react'
import { useSelector, useDispatch } from 'react-redux' 
import { removeTodo } from '../Features/Todo/todoSlice'

function Todos() {
  const todos = useSelector(state => state.todos)  // ✅ match reducer key
  const dispatch = useDispatch()

  return (
    <>
      <div>Todos</div>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => dispatch(removeTodo(todo.id))}>X</button>
          </li>
        ))}
      </ul>
    </>
  )
}

export default Todos