import { motion } from "framer-motion"

export default function ProductPopup({ product, onClose }) {

return (
<motion.div
initial={{ y:200, opacity:0 }}
animate={{ y:0, opacity:1 }}
transition={{ type:"spring", bounce:0.4 }}
className="fixed bottom-6 right-6 bg-white shadow-xl rounded-xl p-4 w-80"
>

<img src={product.image} className="rounded"/>

<h2 className="font-bold">{product.name}</h2>

<p>{product.description}</p>

<p className="text-red-500 font-bold">₹{product.price}</p>

<button className="bg-blue-600 text-white w-full py-2 rounded">
Buy Now
</button>

<button onClick={onClose} className="text-gray-500 mt-2">
Close
</button>

</motion.div>
)
}