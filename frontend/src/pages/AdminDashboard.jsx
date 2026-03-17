import { useState } from "react"
import { socket } from "../services/socket"

export default function AdminDashboard(){

const [product,setProduct] = useState({
 name:"",
 description:"",
 price:"",
 image:""
})

const triggerProduct = ()=>{

socket.emit("triggerProduct",product)

}

return(

<div className="p-10 bg-gray-900 text-white min-h-screen">

<h1 className="text-2xl font-bold mb-6">
Admin Dashboard
</h1>

<div className="space-y-3">

<input
placeholder="Product Name"
className="p-2 w-full text-black rounded"
onChange={(e)=>setProduct({...product,name:e.target.value})}
/>

<input
placeholder="Description"
className="p-2 w-full text-black rounded"
onChange={(e)=>setProduct({...product,description:e.target.value})}
/>

<input
placeholder="Price"
className="p-2 w-full text-black rounded"
onChange={(e)=>setProduct({...product,price:e.target.value})}
/>

<input
placeholder="Image URL"
className="p-2 w-full text-black rounded"
onChange={(e)=>setProduct({...product,image:e.target.value})}
/>

<button
onClick={triggerProduct}
className="bg-red-500 px-6 py-2 rounded mt-3"
>
Trigger Product Popup
</button>

</div>

</div>

)
}
