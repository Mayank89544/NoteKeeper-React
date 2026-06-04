import React, { useState } from 'react'
import { X } from 'lucide-react';

const App = () => {

  const [text , setText] = useState('')
  const [details , setDetails] = useState('')

  const [task , setTask] = useState([])

  const submitHandler = (e)=>{
    e.preventDefault();
    const copyTask = [...task]
    console.log(text , details)

    copyTask.push({text , details})
    setTask(copyTask);
    console.log(task)

    setText('')
    setDetails('')
  }

  const deleteNote = (idx)=>{
    const copyTask = [...task]

    copyTask.splice(idx , 1)

    setTask(copyTask)
  }

  return (
    <div>
      <form onSubmit={
        (e)=>{
          submitHandler(e)
        }}
        className='flex flex-col gap-10 px-5 py-5 m-4 lg:flex-row'
      >

        <div className='flex flex-col gap-5 px-5 py-5 border-2 m-4 w-full lg:w-1/3 h-[50vh] bg-amber-200 rounded-3xl'>
          <h2 className='font-bold bg-blue-300 w-fit p-1 rounded-2xl mx-auto'>Add Notes</h2>
          <input
            type='text'
            placeholder='Enter the text.....'
            className='p-5 border-2 rounded-3xl'
            value={text}
            onChange={(e)=>
              setText(e.target.value)
            }
            >
          </input>

          <textarea
            placeholder='Enter the details....'
            className='p-5 border-2 rounded-3xl'
            value={details}
            onChange={(e) =>
              setDetails(e.target.value)
            }
          >
            
          </textarea>

          <button className='flex active:scale-95 justify-center bg-amber-500 p-3 border-2 rounded-4xl'>
            Add Note
          </button>
        </div>

        <div className='flex flex-col lg:border-l-2'>
          <h1 className='p-3 bg-amber-300 rounded-4xl mx-2 font-bold text-2xl w-fit'>Your Note's</h1>
          <div className='flex flex-wrap gap-5 m-3'>
            {task.map(function(elem , idx){
              return <div key={idx} className="flex flex-col justify-between items-start h-52 w-40 px-5 py-10 bg-cover wrap-break-word text-black bg-[url('https://imgs.search.brave.com/SrwjblseKWC4RW-OZkPZtZ9XMJ19fJrWZWjb0lwL74E/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAxNy8w/My8xOC8xNy80Ni9u/b3RlcGFkLTIxNTQ1/ODFfNjQwLnBuZw')]">
                <div>
                  <h3 className='font-bold'>{elem.text}</h3>
                  <p className='leading-tight'>{elem.details}</p>
                </div>
                <button className='w-fit px-2 active:scale-95 font-bold bg-amber-600 rounded-3xl' type='button'
                 onClick={()=>
                 {
                  deleteNote(idx)
                 }}>
                  Delete Note
                </button>
              </div>
            })}
          </div>
        </div>

      </form>
    </div>
  )
}

export default App
