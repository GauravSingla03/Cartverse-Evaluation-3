import { useState } from 'react'
import { Link } from 'react-router-dom'
import { money } from '../data/products'

function readProducts() {
  try {
    return JSON.parse(localStorage.getItem('cartverse_admin_products') || '[]')
  } catch {
    return []
  }
}

export default function Admin() {
  const [items, setItems] = useState(readProducts)
  const [form, setForm] = useState({ name: '', category: 'Electronics', price: '', oldPrice: '', description: '', image: '' })
  const [editing, setEditing] = useState(null)
  const [message, setMessage] = useState('')

  function save(event) {
    event.preventDefault()
    if (!form.name.trim() || Number(form.price) <= 0) {
      setMessage('Enter a product name and a valid price.')
      return
    }
    let updated
    if (editing !== null) {
      updated = items.map(item => item.id === editing ? { ...item, ...form, price: Number(form.price), oldPrice: Number(form.oldPrice || form.price), rating: item.rating || 4.2, emoji: item.emoji || '🛍️', badge: 'Admin Pick' } : item)
    } else {
      updated = [{ ...form, id: Date.now(), price: Number(form.price), oldPrice: Number(form.oldPrice || form.price), rating: 4.2, emoji: '🛍️', badge: 'New Arrival' }, ...items]
    }
    setItems(updated)
    localStorage.setItem('cartverse_admin_products', JSON.stringify(updated))
    setForm({ name: '', category: 'Electronics', price: '', oldPrice: '', description: '', image: '' })
    setEditing(null)
    setMessage('Product saved successfully.')
  }

  function edit(item) {
    setEditing(item.id)
    setForm({ name: item.name, category: item.category, price: item.price, oldPrice: item.oldPrice, description: item.description, image: item.image })
    setMessage('')
  }

  function remove(id) {
    const updated = items.filter(item => item.id !== id)
    setItems(updated)
    localStorage.setItem('cartverse_admin_products', JSON.stringify(updated))
    setMessage('Product deleted.')
  }

  return <section className="section page-section">
    <div className="section-heading">
      <div><span className="eyebrow">STORE MANAGEMENT</span><h1>Admin dashboard</h1><p className="muted">Manage the products added for this browser demo.</p></div>
      <Link className="secondary-btn" to="/shop">Back to shop</Link>
    </div>
    <div className="admin-stats"><div className="panel"><small>Products added by admin</small><strong>{items.length}</strong></div><div className="panel"><small>Product categories</small><strong>{new Set(items.map(item => item.category)).size}</strong></div><div className="panel"><small>Management mode</small><strong>Local demo</strong></div></div>
    <div className="admin-layout">
      <form className="panel form-stack admin-form" onSubmit={save}>
        <h2>{editing !== null ? 'Edit product' : 'Add a product'}</h2>
        <label>Product name<input value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} /></label>
        <label>Category<select value={form.category} onChange={event => setForm({ ...form, category: event.target.value })}>{['Electronics', 'Fashion', 'Home', 'Beauty', 'Sports', 'Books'].map(category => <option key={category}>{category}</option>)}</select></label>
        <div className="two-fields"><label>Price (₹)<input type="number" min="1" value={form.price} onChange={event => setForm({ ...form, price: event.target.value })} /></label><label>Old price (₹)<input type="number" min="1" value={form.oldPrice} onChange={event => setForm({ ...form, oldPrice: event.target.value })} /></label></div>
        <label>Image URL<input type="url" value={form.image} onChange={event => setForm({ ...form, image: event.target.value })} placeholder="https://example.com/image.jpg" /></label>
        <label>Description<textarea rows="3" value={form.description} onChange={event => setForm({ ...form, description: event.target.value })} /></label>
        {message && <p className="form-message" role="status">{message}</p>}
        <button className="primary full">{editing !== null ? 'Update product' : 'Add product'}</button>
        {editing !== null && <button type="button" className="secondary-btn full" onClick={() => { setEditing(null); setForm({ name: '', category: 'Electronics', price: '', oldPrice: '', description: '', image: '' }) }}>Cancel edit</button>}
      </form>
      <div className="admin-products"><h2>Managed products</h2>{items.length ? items.map(item => <article className="panel admin-product" key={item.id}><div><b>{item.name}</b><small>{item.category} · {money(item.price)}</small></div><div><button className="text-action" onClick={() => edit(item)}>Edit</button><button className="text-action danger" onClick={() => remove(item.id)}>Delete</button></div></article>) : <div className="panel"><p className="muted">No admin products yet. Add your first product using the form.</p></div>}</div>
    </div>
    <p className="fine-print">This dashboard demonstrates frontend CRUD with browser storage. It is not connected to a secure backend or real inventory.</p>
  </section>
}
