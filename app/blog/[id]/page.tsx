"use server"

import { deleteBlog, getBlog } from '@/server/action'
import Link from 'next/link'
interface BlogProps{
    params:{
        id:string
    }
}

async function Detail({params} : BlogProps) {
    const {id}=await params
   const {success} = await getBlog(Number(id))
    
  return (
    <div className='border border-t-4 border-teal-600 rounded-md'>
        <h2>Details page</h2>
         <p className="text-2xl text-white">{success?.title}</p>
        <p className='text-gray-300'>{success?.description}</p>
        <div className='flex gap-3'>
            <form action={deleteBlog}>
            <input type="text" name='id' value={id} hidden readOnly/>
            <button className='text-red-600 font-bold text-lg'>delete</button>
        </form>
        <Link href={`/create/${success.id}`} className='text-blue-700 underline '>edit</Link>
        </div>
    </div>
  )
}

export default Detail