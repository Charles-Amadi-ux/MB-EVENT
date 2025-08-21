import React from 'react'
import frame from '../assets/Images/Frame 1171276813.svg'
import image from '../assets/Images/image 3.svg'
import AuthLayout from '../Layout/AuthLayout'

export default function ForgotPassword2() {
  return (
    <div>
            <AuthLayout image={image}>
                <form className='flex flex-col w-[300px] lg:w-[486px] gap-[20px] items-center md:items-stretch'>
                <img className='w-[199.38px] h-[81px] m-auto' src={frame} alt="" />
    
            <div  className='flex flex-col gap-[5px]'>
                <h1 className='text-2xl lg:text-4xl font-bold'>Reset Password</h1>
                <p className='text-md lg:text-2xl'>Enter your new password</p>
            </div>
    
            <div className='flex flex-col gap-[23px]'>
                <input className='border-[1px] rounded-[6px]  pt-[12px] pr-[10px] pb-[12px] pl-[10px] w-[300px] lg:w-[486px]' type="password" placeholder='password' />
                <input className='border-[1px] rounded-[6px]  pt-[12px] pr-[10px] pb-[12px] pl-[10px] w-[300px] lg:w-[486px]' type="password" placeholder='Confirm password'/>
            </div>
    
            <div>
                <button className='bg-violet-500 text-white pt-[12px] pr-[36px] pb-[12px] pl-[36px] rounded-[4px] w-[300px] lg:w-[486px] hover:cursor-pointer hover:bg-violet-800'>Reset Password</button>
            </div>

                </form>
            </AuthLayout>
        </div>
  )
}
