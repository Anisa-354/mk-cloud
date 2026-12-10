import { NavLink } from 'react-router-dom'
function Sidebar() {
return (
<div className="bg-dark text-white p-3"
style={{ minHeight: "100vh", width: "230px" }}>
<h5>Menu</h5>
<hr />
<ul className="nav flex-column">
<li className="nav-item">
<NavLink className="nav-link text-white"
to="/">Dashboard</NavLink>
</li>
<li className="nav-item">
<NavLink className="nav-link text-white"
to="/servers">Servers</NavLink>
</li>
<li className="nav-item">
<NavLink className="nav-link text-white"
to="/add">Add Server</NavLink>
</li>
</ul>
</div>
)
}
export default Sidebar