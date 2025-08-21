import React from 'react'
import frame from '../assets/Images/Frame 1171276813.svg'
import image from '../assets/Images/image 3.svg'
import { Link } from 'react-router-dom'
import AuthLayout from '../Layout/AuthLayout'

export default function ForgotPassword() {
 

  return (
    <div>
        <AuthLayout image={image}>
            <form className='flex flex-col w-[300px] lg:w-[486px] gap-[20px] items-center md:items-stretch'>
            <img className='w-[199.38px] h-[81px] m-auto' src={frame} alt="" />
       

        <div  className='flex flex-col gap-[5px]'>
            <h1 className='text-2xl lg:text-4xl font-bold'>Forgot Password ?</h1>
            <p className='text-md lg:text-2xl'>No worries, we'll send you instructions to help.</p>
        </div>

        <div>
            <input className='border-[1px] rounded-[6px]  pt-[12px] pr-[10px] pb-[12px] pl-[10px] w-[300px] lg:w-[486px]' type="email" placeholder='Email' />
        </div>

        
            <Link to={"/forgot2"}>
            <button className='bg-violet-500 text-white pt-[12px] pr-[36px] pb-[12px] pl-[36px] rounded-[4px] text-center w-[300px] lg:w-[486px] hover:cursor-pointer hover:bg-violet-800'>
                Reset Password
            </button>
            </Link>
        
        
            </form>
        </AuthLayout>
    </div>
  )
}
