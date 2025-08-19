"use server"

import Button from './Button'
import { createBlog } from '@/server/action'
function CreateForm() {
 
  return (
   
        <form action={createBlog} className='w-full flex flex-col gap-5 text-white'>
            <label htmlFor="">title</label>
            <input type="text" name='title' placeholder='enter title...' className='border mb-5 border-b-4 border-teal-600 rounded-md py-1 ps-5 w-full'/>
            <label htmlFor="">description</label>
            <textarea name="description" id="" cols={30} rows={10}
            placeholder='enter description...'
             className='border mb-5 border-b-4 w-full border-teal-600 rounded-md py-1 ps-5'>

            </textarea>
            <Button label='blog'/>
        </form>
      )
}

export default CreateForm