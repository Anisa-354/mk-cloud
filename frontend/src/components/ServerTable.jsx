import api from "../services/api"
function ServerTable({ tasks, loading, onEdit, loadTasks }) {
const handleDelete = async (id) => {
if (!window.confirm("Yakin hapus data ini?")) return
try {
await api.delete(`/tasks/${id}`)
loadTasks()
} catch (error) {
console.error("Gagal hapus data :", error)
alert("Gagal hapus data")
}
}
if (loading) return <p>Loading...</p>
return (
<div className="card">
<div className="card-body">
<h5 className="card-title">Daftar Server</h5>
<table className="table table-striped">
<thead>
<tr>
<th>ID</th>
<th>Title</th>
<th>Description</th>
<th>Status</th>
<th>Aksi</th>
</tr>
</thead>
<tbody>
{tasks.map((task) => (
<tr key={task.id}>
<td>{task.id}</td>
<td>{task.title}</td>
<td>{task.description}</td>
<td>{task.status}</td>
<td>
<button className="btn btn-warning btn-sm me-2" onClick={() => onEdit(task)}>Edit</button>
<button className="btn btn-danger btn-sm" onClick={() => handleDelete(task.id)}>Hapus</button>
</td>
</tr>
))}
</tbody>
</table>
</div>
</div>
)
}
export default ServerTable