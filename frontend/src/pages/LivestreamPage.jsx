import { useEffect, useState } from "react"
import { socket } from "../services/socket"
import ProductPopup from "../components/ProductPopup"

export default function LivestreamPage(){

const [product,setProduct] = useState(null)
const [messages,setMessages] = useState([])
const [msg,setMsg] = useState("")
const [username] = useState("User")
const[viewers,setViewers]=useState([])

useEffect(()=>{
    socket.on("viewerList",(data)=>{
        setViewers(data)
        })

socket.off("receiveMessage")
socket.off("showProduct")

socket.on("receiveMessage",(data)=>{
setMessages(prev => [...prev,data])
})

socket.on("showProduct",(data)=>{
setProduct(data)
})

return ()=>{
socket.off("receiveMessage")
socket.off("showProduct")
}

},[])

const sendMessage = () => {

if(!msg) return

const messageData = {
user: username,
text: msg,
time: new Date().toLocaleTimeString()
}

socket.emit("sendMessage", messageData)

setMsg("")
}

return(

<div className="h-screen bg-gray-950 text-white flex flex-col">

{/* HEADER */}
<div className="text-sm text-gray-400">
👁 {viewers.length} Watching
</div>
<div className="flex items-center justify-between px-6 py-3 bg-gray-900 border-b border-gray-700">

<h1 className="text-xl font-bold text-blue-400">
Live Webinar Platform
</h1>

<div className="text-sm text-gray-400">
👁 {viewers.length}watching
</div>

</div>

<div className="flex flex-1 overflow-hidden">

{/* VIDEO SECTION */}
<div className="mt-4 bg-gray-800 p-3 rounded">

<h3 className="font-bold mb-2">
Active Viewers
</h3>

{viewers.map((v,i)=>(
<p key={i} className="text-sm text-gray-300">
Viewer {i+1}
</p>
))}

</div>
<div className="flex-1 flex flex-col p-6">

<h2 className="text-lg font-semibold mb-4">
Live Stream
</h2>

<div className="rounded-xl overflow-hidden shadow-xl">

<iframe
className="w-full h-[520px]"
src="https://www.youtube.com/embed/jfKfPfyJRdk"
title="Live Stream"
allowFullScreen
></iframe>

</div>

</div>

{/* CHAT PANEL */}
<div className="w-96 bg-gray-900 border-l border-gray-700 flex flex-col">

<div className="p-4 border-b border-gray-700">

<h3 className="font-semibold text-lg">
💬 Live Chat
</h3>

</div>

<div className="flex-1 overflow-y-auto p-4 space-y-3">

{messages.map((m,i)=>(
<div key={i} className="bg-gray-800 p-3 rounded-lg">

<div className="flex justify-between text-sm">

<span className="text-blue-400 font-semibold">
{m.user}
</span>

<span className="text-gray-500">
{m.time}
</span>

</div>

<p className="mt-1 text-gray-200">
{m.text}
</p>

</div>
))}

</div>

{/* CHAT INPUT */}
<div className="p-4 border-t border-gray-700 flex">

<input
value={msg}
onChange={(e)=>setMsg(e.target.value)}
placeholder="Type message..."
className="flex-1 p-2 rounded-lg text-black"
/>

<button
onClick={sendMessage}
className="ml-3 px-5 bg-blue-600 hover:bg-blue-700 rounded-lg"
>
Send
</button>

</div>

</div>

</div>

{/* PRODUCT POPUP */}
{product && (
<ProductPopup
product={product}
onClose={()=>setProduct(null)}
/>
)}

</div>

)
}