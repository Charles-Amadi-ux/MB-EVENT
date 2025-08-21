import React from 'react'

export default function AuthLayout({children, image}) {
  return (
    <div className='flex flex-row w-full lg:h-screen items-center justify-between p-4'>
      <img className='w-1/2 h-full object-cover rounded-[10px] hidden lg:block ' src={image} alt="" />
      <div className='flex flex-col items-center justify-center text-start w-1/2'>
        {children}
      </div>
    </div>
  )
}

