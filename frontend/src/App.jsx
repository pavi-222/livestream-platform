import { BrowserRouter, Routes, Route } from "react-router-dom"

import LivestreamPage from "./pages/LivestreamPage"
import AdminDashboard from "./pages/AdminDashboard"

function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<LivestreamPage />} />

<Route path="/admin" element={<AdminDashboard />} />

</Routes>

</BrowserRouter>

)

}

export default App