import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todo/todoSlice'

const AddTodo = () => {

    const [text,setText] = useState("");

    const dispatch = useDispatch()

    let focusing = (e) => {
        setText(e.target.value)
    }

    function handelClick(){
        dispatch(addTodo({
            id:Date.now(),
            text:text
        }))
        setText("");
    }
  return (
    <div>
        <input type="text" placeholder='Enter TODO' value={text} onChange={focusing}/>
        <button onClick={handelClick}>Add Todo</button>
    </div>
  )
}


export default AddTodo