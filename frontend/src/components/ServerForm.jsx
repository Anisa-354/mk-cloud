import { useEffect, useState } from "react"
import api from "../services/api"
function ServerForm({ editingTask, setEditingTask, loadTasks }) {
const [form, setForm] = useState({ title: "", description: "", status: "Running" })
const [loading, setLoading] = useState(false)
useEffect(() => {
if (editingTask) {
setForm({
title: editingTask.title || "",
description: editingTask.description || "",
status: editingTask.status || "Running"
})
}
}, [editingTask])
const handleChange = (e) => {
setForm({ ...form, [e.target.name]: e.target.value })
}
const handleSubmit = async (e) => {
e.preventDefault()
try {
setLoading(true)
if (editingTask) {
await api.put(`/tasks/${editingTask.id}`, form)
setEditingTask(null)
} else {
await api.post("/tasks", form)
}
setForm({ title: "", description: "", status: "Running" })
loadTasks()
} catch (error) {
console.error("Gagal simpan data :", error)
alert("Gagal simpan data")
} finally {
setLoading(false)
}
}
const handleCancel = () => {
setEditingTask(null)
setForm({ title: "", description: "", status: "Running" })
}
return (
<div className="card mb-4">
<div className="card-body">
<h5 className="card-title">{editingTask ? "Edit Server" : "Tambah Server"}</h5>
<form onSubmit={handleSubmit}>
<div className="mb-3">
<label className="form-label">Title</label>
<input type="text" className="form-control" name="title" value={form.title} onChange={handleChange} required />
</div>
<div className="mb-3">
<label className="form-label">Description</label>
<input type="text" className="form-control" name="description" value={form.description} onChange={handleChange} required />
</div>
<div className="mb-3">
<label className="form-label">Status</label>
<select className="form-control" name="status" value={form.status} onChange={handleChange}>
<option value="Running">Running</option>
<option value="Stopped">Stopped</option>
<option value="Maintenance">Maintenance</option>
</select>
</div>
<button type="submit" className="btn btn-primary" disabled={loading}>{loading ? "Menyimpan..." : editingTask ? "Update" : "Tambah"}</button>
{editingTask && <button type="button" className="btn btn-secondary ms-2" onClick={handleCancel}>Batal</button>}
</form>
</div>
</div>
)
}
export default ServerForm