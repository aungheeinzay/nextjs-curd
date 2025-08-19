'use server'
import { revalidatePath } from "next/cache"
import { db } from "."
import { blog} from "./schema"
import { redirect } from "next/navigation"
import { eq } from "drizzle-orm"


export const getAllBlog = async ()=>{
    const allblog = await db.query.blog.findMany()
   if(!allblog){
    return {error:"no blog exit"}
   }
   return {success: allblog}
}

export const createBlog = async (formdata:FormData)=>{
    const title = formdata.get("title")?.toString()
    const description = formdata.get("description")?.toString()
    if(!title || !description){
        throw new Error("all field are rquired")
    }
    await db.insert(blog).values({title,description})
    revalidatePath("/")
    redirect("/")
    
}
export const getBlog = async (id:number) =>{
    const oneBlog = await db.query.blog.findFirst({where:eq(blog.id,id)})
    if(!oneBlog){
        redirect("/")
    }
    return {success:oneBlog}
}

export const deleteBlog = async(formdata :FormData)=>{
    const id = Number(formdata.get("id"))
    if(!id){
        throw new Error("not blog found")
    }
    await db.delete(blog).where(eq(blog.id,id))
    revalidatePath("/")
    redirect("/")
    
}

export const updateBlog = async(formdata:FormData)=>{

    const id = formdata.get("id")
    const title = formdata.get("title")?.toString()
    const description = formdata.get("description")?.toString()
    if(!id || !title || !description){
        throw new Error("all field are required")
    }
    await db.update(blog).set({title,description}).where(eq(blog.id,Number(id)))
    revalidatePath("/")
    redirect("/")
}