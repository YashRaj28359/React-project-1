import React, { useState } from 'react'
import Card from './components/Card'

const App = () => {


  const [userName, setUserName] = useState('')
  const [userRole, setUserRole] = useState('')
  const [imgUrl, setImgUrl] = useState('')
  const [desc, setDesc] = useState('')

  const [allUsers, setallUsers] = useState([])

  const submitHandeler = (e) =>{

    e.preventDefault()

    const oldUsers = [...allUsers]

    oldUsers.push({userName,userRole,imgUrl,desc})

    setallUsers(oldUsers)

    
    
    


 setDesc('')
 setImgUrl('')
 setUserName('')
 setUserRole('')
}

const deleteHandeler = (idx)=>{

  const copyusers =[...allUsers]
  copyusers.splice(idx,1)

  setallUsers(copyusers)

}

  return (
    <div className='h-screen bg-black text-white p-5'>

      <form
      onSubmit={submitHandeler}
      className='p-2'>

        <input className='border-2 rounded  lg:w-[45%] py-3 px-5 m-2' 
        value={userName}
        onChange={(e)=>{
            setUserName(e.target.value);
            
        }}
        type="text" 
        placeholder='Enter Name' />

        <input className='border-2 rounded  lg:w-[45%] py-3 px-5 m-2' 
        value={userRole}
        onChange={(e)=>{
            setUserRole(e.target.value);
            
        }}
        type="text" 
        placeholder='User Role' />

        <input className='border-2 rounded  lg:w-[45%] py-3 px-5 m-2' 
        value={imgUrl}
        onChange={(e)=>{
            setImgUrl(e.target.value);
            
        }}
        type="text" 
        placeholder='Image URL' />

        <input className='border-2 rounded  lg:w-[45%] py-3 px-5 m-2' 
        value={desc}
        onChange={(e)=>{
            setDesc(e.target.value);
            
        }}
        type="text" 
        placeholder='Description' />

        <button
        
         className=' lg:w-[92%] m:w-[92%] sm:w-[92%] rounded bg-emerald-800 py-3 px-5 font-bold active:scale-95'> Submit</button>

      </form>

      <div className='px-4 gap-4 py-10 flex flex-wrap'>
        
        {allUsers.map(function(elem,idx){

          return <Card idx={idx} elem={elem} deleteHandeler={deleteHandeler} />
        })}
      </div>
      
    </div>
  )
}

export default App
