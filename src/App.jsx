import { useState } from 'react'

const App = () => {
 const [title, setTitle] = useState('')
 const [details, setDetails] = useState('')
 const [task, setTask] = useState([])
  const submitHandler=(e)=>{
    e.preventDefault();
    
    const copyTask=[...task]
   console.log(task)
    copyTask.push({title,details})
    
    setTask(copyTask)
    console.log(task)
    setTitle('')
    setDetails('')
  }
  const deleteNote=(idx)=>{
const copyTask=[...task]
console.log(copyTask[idx])
copyTask.splice(idx,1)
setTask(copyTask)

  }
 
  return (
    <div className='h-screen lg:flex bg-[#FDE68A] text-[#3C6E91]'>
      <form onSubmit={(e)=>{
        submitHandler(e)}}className='flex items-start lg:w-1/2 gap-4 flex-col p-10'>
<h1 className='text-3xl text-[#3C6E91] font-bold' >Add Notes</h1>
          <input 
          type='text'
           placeholder='Enter Notes Heading'
            className='py-5 text-[#0F172A]
 font-medium w-full outline-none border-2 px-2 rounded'
            value={title}
            onChange={(e)=>{
             setTitle(e.target.value)
            }}
           />
           <textarea
            type='text'
         placeholder='Writing Details'
              className='py-2 h-32 text-[#0F172A] font-medium w-full outline-none border-2 px-2 rounded'
              value={details}
            onChange={(e)=>{
             setDetails(e.target.value)
            }}
              />
<button className='bg-[#3C6E91] active:bg-gray-300 font-medium w-full outline-none rounded text-[white] py-2 px-5'>Add Note</button>

</form>
<div className='lg:w-1/2 lg:border-l-2 p-10'>
<h1 className='text-3xl text-[#3C6E91] font-bold'>Recent Notes</h1>
<div className='items-start justify-start flex flex-wrap gap-5 mt-5 h-[90%] overflow-auto'>
  {/* <div className="card bg-white h-50 w-42 rounded-2xl"></div> */}
 {task.map(function(elem,idx){
return <div key={idx} className="flex flex-col justify-between relative card bg-cover gap-2 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] px-7 pt-6 pb-5 h-48 w-40 rounded-2xl">

<div>
  <h3 className='leading-tight text-[#0F172A] text-lg font-bold'>{elem.title}</h3>
<p className='text-#0F172A mt-2 font-medium text-sm leading-tight'>{elem.details}</p>
  </div>
  <button onClick={()=>{
    deleteNote(idx)}} className='py-1 text-xs cursor-pointer active:scale-95 font-bold bg-[#3C6E91] rounded text-white'>Delete</button>
</div>
 })}
  
  
</div>
</div>
     </div>
   
  )
}

export default App
    