import React from 'react'
import { Button } from "@/components/ui/button";
function Comments  ()  {
  return (
    <div>
    <div className='flex flex-row gap-10 ml-22 mt-15'>
        <h1 className='text-2xl'> Comments</h1>
        <Button variant='outline' className='ml-130 '>Apporoved</Button>
        <Button variant='outline' className=''>Not Approved</Button>
    </div>
    <div className='h-100 w-250 border-2 ml-20 rounded-2xl mt-5'>
        
    </div>
    </div>
  )
}

export default Comments