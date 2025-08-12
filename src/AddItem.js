import React, { useState, useEffect } from 'react';
import { db } from './scr/firebase';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc, query, where } from 'firebase/firestore';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';

function AddItem() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', description: '' });
  const [items, setItems] = useState([]);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!user) navigate('/login');
    fetchItems();
    // eslint-disable-next-line
  }, [user]);

  const fetchItems = async () => {
    if (!user) return;
    const q = query(collection(db, 'items'), where('ownerId', '==', user.uid));
    const querySnapshot = await getDocs(q);
    setItems(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!form.title || !form.description) {
      setError('Title and description are required.');
      return;
    }
    try {
      await addDoc(collection(db, 'items'), {
        title: form.title,
        description: form.description,
        ownerId: user.uid,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      setSuccess('Item added successfully!');
      setForm({ title: '', description: '' });
      fetchItems();
    } catch (err) {
      setError('Error adding item: ' + err.message);
    }
  };

  const startEdit = (item) => {
    setEditId(item.id);
    setForm({ title: item.title, description: item.description });
    setSuccess('');
    setError('');
  };

  const updateItem = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description) {
      setError('Title and description are required.');
      return;
    }
    try {
      await updateDoc(doc(db, 'items', editId), {
        title: form.title,
        description: form.description,
        updatedAt: new Date().toISOString()
      });
      setEditId(null);
      setForm({ title: '', description: '' });
      setSuccess('Item updated successfully!');
      setError('');
      fetchItems();
    } catch (err) {
      setError('Error updating item: ' + err.message);
    }
  };

  const deleteItem = async (id) => {
    try {
      await deleteDoc(doc(db, 'items', id));
      setSuccess('Item deleted successfully!');
      setError('');
      fetchItems();
    } catch (err) {
      setError('Error deleting item: ' + err.message);
    }
  };

  return (
    <div style={{
      maxWidth: 800,
      margin: '40px auto',
      padding: 32,
      background: 'linear-gradient(135deg, #e3f2fd 0%, #fff 100%)',
      borderRadius: 18,
      boxShadow: '0 4px 32px rgba(30,30,60,0.12)',
      fontFamily: 'Segoe UI, Arial, sans-serif',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <h2 style={{ color: '#1976d2', fontWeight: 700, fontSize: '2.2rem', marginBottom: 8 }}>Add & Manage Items</h2>
          <div style={{ color: '#333', fontSize: '1.1rem', marginBottom: 4 }}>
            Welcome! Here you can add new items, update or delete them if needed. If you add something by mistake, simply edit or remove it. Manage your items easily and keep your list organized!
          </div>
        </div>
        <button
          onClick={() => navigate('/home')}
          style={{ padding: '10px 28px', borderRadius: 8, background: '#1976d2', color: '#fff', border: 'none', fontWeight: 600, fontSize: 18, boxShadow: '0 2px 8px rgba(30,30,60,0.10)' }}
        >
          Exit
        </button>
      </div>
      <form onSubmit={editId ? updateItem : handleSubmit} style={{
        marginBottom: 32,
        background: '#fff',
        padding: 24,
        borderRadius: 12,
        boxShadow: '0 2px 12px rgba(30,30,60,0.08)',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}>
        <input
          type="text"
          name="title"
          placeholder="Item Title or Name"
          value={form.title}
          onChange={handleChange}
          required
          style={{ fontSize: '1.1rem', padding: 10, borderRadius: 8, border: '1px solid #90caf9', marginBottom: 4 }}
        />
        <textarea
          name="description"
          placeholder="Item Description"
          value={form.description}
          onChange={handleChange}
          required
          style={{ fontSize: '1.1rem', padding: 10, borderRadius: 8, border: '1px solid #90caf9', minHeight: 60, marginBottom: 4 }}
        />
        {/* Show createdAt, updatedAt, and ownerId after item is created or in edit mode */}
        {(success || editId) && (
          <div style={{ marginBottom: 10, marginTop: 10, background: '#e3f2fd', padding: 10, borderRadius: 8 }}>
            <div><strong>Owner ID:</strong> {user?.uid}</div>
            {editId ? (
              <>
                <div><strong>Created At:</strong> {items.find(i => i.id === editId)?.createdAt ? new Date(items.find(i => i.id === editId)?.createdAt).toLocaleString() : ''}</div>
                <div><strong>Updated At:</strong> {items.find(i => i.id === editId)?.updatedAt ? new Date(items.find(i => i.id === editId)?.updatedAt).toLocaleString() : ''}</div>
              </>
            ) : (
              <>
                <div><strong>Created At:</strong> {new Date().toLocaleString()}</div>
                <div><strong>Updated At:</strong> {new Date().toLocaleString()}</div>
              </>
            )}
          </div>
        )}
        <div style={{ display: 'flex', gap: 16 }}>
          <button type="submit" style={{ flex: 1, padding: '12px 0', borderRadius: 8, background: editId ? '#64b5f6' : '#43a047', color: '#fff', border: 'none', fontWeight: 700, fontSize: 16 }}>
            {editId ? 'Update Item' : 'Add Item'}
          </button>
          {editId && (
            <button type="button" onClick={() => { setEditId(null); setForm({ title: '', description: '' }); setSuccess(''); setError(''); }} style={{ flex: 1, padding: '12px 0', borderRadius: 8, background: '#bbb', color: '#fff', border: 'none', fontWeight: 700, fontSize: 16 }}>
              Cancel
            </button>
          )}
        </div>
      </form>
      {error && <div style={{ color: '#e57373', marginBottom: 16, fontWeight: 600 }}>{error}</div>}
      {success && <div style={{ color: '#43a047', marginBottom: 16, fontWeight: 600 }}>{success}</div>}
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 8, background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px rgba(30,30,60,0.08)' }}>
        <thead>
          <tr style={{ background: '#1976d2', color: '#fff', fontSize: '1.1rem' }}>
            <th style={{ padding: '14px', border: 'none', borderTopLeftRadius: 12 }}>Title</th>
            <th style={{ padding: '14px', border: 'none' }}>Description</th>
            <th style={{ padding: '14px', border: 'none' }}>Created At</th>
            <th style={{ padding: '14px', border: 'none' }}>Updated At</th>
            <th style={{ padding: '14px', border: 'none', borderTopRightRadius: 12 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr><td colSpan={5} style={{ textAlign: 'center', color: '#888', padding: '32px 0', fontSize: '1.1rem' }}>No items found.</td></tr>
          ) : (
            items.map(item => (
              <tr key={item.id} style={{ background: '#f7f7f7', fontSize: '1.05rem' }}>
                <td style={{ padding: '12px', borderBottom: '1px solid #e3f2fd' }}>{item.title}</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #e3f2fd' }}>{item.description}</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #e3f2fd' }}>{item.createdAt ? new Date(item.createdAt).toLocaleString() : ''}</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #e3f2fd' }}>{item.updatedAt ? new Date(item.updatedAt).toLocaleString() : ''}</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #e3f2fd' }}>
                  <button onClick={() => startEdit(item)} style={{ marginRight: 10, padding: '8px 20px', borderRadius: 8, background: '#64b5f6', color: '#fff', border: 'none', fontWeight: 700, fontSize: 15 }}>Edit</button>
                  <button onClick={() => deleteItem(item.id)} style={{ padding: '8px 20px', borderRadius: 8, background: '#e57373', color: '#fff', border: 'none', fontWeight: 700, fontSize: 15 }}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AddItem;
