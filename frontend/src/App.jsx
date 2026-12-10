import { BrowserRouter } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import MainLayout from "./layouts/MainLayout"
import Dashboard from "./pages/Dashboard"
import Server from "./pages/Server"
import AddServer from "./pages/AddServer"
import NotFound from "./pages/NotFound"
function App() {
return (
<BrowserRouter>
<MainLayout>
<Routes>
<Route path="/" element={<Dashboard />} />
<Route path="/servers" element={<Server />} />
<Route path="/add" element={<AddServer />} />
<Route path="*" element={<NotFound />} />
</Routes>
</MainLayout>
</BrowserRouter>
)
}
export default App