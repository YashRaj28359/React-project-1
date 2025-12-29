import React from 'react'

const Card = (props) => {
  return (
    
    <div className='lg:w-[23vw] m:w-[35vw] sm:w-[55vw]  rounded-xl bg-white flex flex-col items-center text-center p-3  '>
        <img className='w-24 h-24 rounded-full object-center object-cover mb-3 ' src={props.elem.imgUrl} alt="" />
        <h1 className='text-black font-bold text-3xl mb-1'>{props.elem.userName}</h1>
        <h5 className='text-blue-500 font-semibold text-2xl mb-2'>{props.elem.userRole}</h5>
        <p className='text-black text-sm'>{props.elem.desc}</p>
        <button onClick={()=>{

          props.deleteHandeler(props.idx)

        }} className='bg-red-600 py-2 cursor-pointer active:scale-95 px-5 mt-3 rounded'>Remove</button>
     
    </div>
  )
}

export default Card
