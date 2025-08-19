interface blogCardProps{
    id:number
    title:string
    description:string
}
import Link from "next/link"

function BlogCard({id,title,description}:blogCardProps) {
  return (
    <div className='flex flex-col gap-3 rounded-md p-2 px-2 border-2 border-teal-600 mb-10'>
        <p className="text-2xl text-white">{title}</p>
        <p className='text-gray-300'>{description.slice(0,40)}<Link href={`blog/${id}`}
        className="text-teal-300 "> see more...</Link></p>
    </div>
  )
}

export default BlogCard