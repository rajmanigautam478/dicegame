import React, { useState } from 'react'
import dice from '../assets/dice.jpeg'

const Page1 = ({goto}) => {

    


  return (
    <>

<div className='flex items-center justify-between  px-30 py-16  bg-white h-screen'>

<div>
    <img src={dice} alt=""  className='h-100 '/>
</div>
<div className='h-50 '>
    <h1 className='font-bold text-9xl mb-4'>Dice Game</h1>
    <button onClick={goto}  className='border border-2 px-5 py-2 rounded-b-md  bg-black text-white ' >PlayGame</button>
</div>

</div>


    
    </>
  )
}

export default Page1