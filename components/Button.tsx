'use client'
import { useFormStatus } from "react-dom"

interface buttonProp{
    label:string
}

function Button({label}:buttonProp) {
    const {pending}=useFormStatus()
  return (
    <button disabled={pending}
     className="text-teal-700 bg-white px-2 py-1 rounded-md">{label || "default"}</button>
  )
}

export default Button