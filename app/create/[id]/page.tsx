"use server"

interface createBlogProps{
    params:{
        id:string
    }
}
import Button from '@/components/Button'
import { createBlog,getBlog, updateBlog } from '@/server/action'
async function CreateForm({params}:createBlogProps) {
 const {id} = await params
 
 const {success} = await getBlog(Number(id))
  return (
   
        <form action={updateBlog} className='w-full flex flex-col gap-5 text-white'>
            <input type="text" name='id' value={id} hidden readOnly/>
            <label htmlFor="">title</label>
            <input type="text" name='title' placeholder='enter title...' defaultValue={success.title}
            className='border mb-5 border-b-4 border-teal-600 rounded-md py-1 ps-5 w-full'/>
            <label htmlFor="">description</label>
            <textarea name="description" id="" cols={30} rows={10}
            placeholder='enter description...'
             className='border mb-5 border-b-4 w-full border-teal-600 rounded-md py-1 ps-5'
             defaultValue={success.description}>

            </textarea>
            <Button label='update'/>
        </form>
      )
}

export default CreateForm