import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { deleteTodo } from '../features/todo/todoSlice'

const TodoList = () => {

    const dispatch = useDispatch();

    const todos = useSelector((state) =>(state.todo.todos))
  return (
    <div>
        {
            todos.map((todo) => (
                <div key={todo.id}>
                    <p>{todo.text}</p>
                    <button onClick={() => dispatch(deleteTodo(todo.id))}>Delete</button>
                </div>
            ))
        }

    </div>
  )
}

export default TodoList