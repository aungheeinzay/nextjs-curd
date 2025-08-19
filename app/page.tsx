'use server'
import { getAllBlog } from '@/server/action'
import BlogCard from '@/components/BlogCard'



async function Home() {
const {error,success} =await getAllBlog()

if(error){
  throw new Error(error)
}
  return (
    <main>
      {
        success?.length===0 && <p>no blog now</p>
      }
      {
        success && success.map(({id,title,description})=>(
          <BlogCard key={id} id={id} title={title} description={description}/>
       ))
      }
    </main>
  )
}

export default Home