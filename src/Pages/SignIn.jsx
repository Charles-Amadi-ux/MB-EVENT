import React from 'react'
import AuthLayout from '../Layout/AuthLayout'
import image from '../assets/Images/image 3.svg'
import frame from '../assets/Images/Frame 1171276813.svg'
import { Link } from 'react-router-dom'

export default function SignIn() {
  return (
    <div>
        <AuthLayout image={image}>
            <form className='flex flex-col w-[300px] lg:w-[486px] gap-[20px] items-center md:items-stretch'>
            <img className='w-[199.38px] h-[81px] m-auto' src={frame} alt="logo" />

            <div className='flex flex-col gap-[28px]'>
                <div className='flex flex-col gap-[5px] '>
                    <h1 className='text-4xl font-bold'>Welcome Back</h1>
                    <h2 className='text-2xl font-semibold'>Sign into your account</h2>
            </div>


            <div className='flex flex-col gap-[23px]'>
                <input className='border pt-[12px] pr-[10px] pb-[12px] pl-[10px] rounded-[6px]' type="email"  placeholder='Email'/>
                <input className='border  pt-[12px] pr-[10px] pb-[12px] pl-[10px] rounded-[6px]' type="password"  placeholder='Password'/>
                <Link className='underline' to={"/forgot"}>forgt password?</Link>
                <button className='bg-violet-500 pt-[12px] pr-[36px] pb-[12px] pl-[36px] rounded-[4px] text-white'>Sign in</button>
            </div>


            <p>Don't have an account? <Link className='text-violet-500 font-semibold' to={"/signup"}>Sign Up</Link></p>
            </div>
        </form>
        </AuthLayout>
    </div>
  )
}
