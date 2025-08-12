import React, { useState, useEffect } from 'react';
import { db } from './scr/firebase';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc, query, where } from 'firebase/firestore';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';

function Items() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: '', description: '' });
  const [editId, setEditId] = useState(null);

  // Redirect if not authenticated
  useEffect(() => {
    if (!user) navigate('/login');
  }, [user, navigate]);

  // Fetch items for the logged-in user
  const fetchItems = async () => {
    if (!user) return;
    const q = query(collection(db, 'items'), where('userId', '==', user.uid));
    const querySnapshot = await getDocs(q);
    setItems(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  useEffect(() => {
    fetchItems();
    // eslint-disable-next-line
  }, [user]);

  // Add new item
  const addItem = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description) {
      alert('Title and description are required.');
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
      setForm({ title: '', description: '' });
      fetchItems();
    } catch (err) {
      alert('Error adding item: ' + err.message);
    }
  };

  // Start editing an item
  const startEdit = (item) => {
    setEditId(item.id);
    setForm({ title: item.title, description: item.description });
  };

  // Update item
  const updateItem = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description) {
      alert('Title and description are required.');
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
      fetchItems();
    } catch (err) {
      alert('Error updating item: ' + err.message);
    }
  };

  // Delete item
  const deleteItem = async (id) => {
    await deleteDoc(doc(db, 'items', id));
    fetchItems();
  };

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', padding: 24, background: '#fff', borderRadius: 12, boxShadow: '0 2px 16px rgba(30,30,60,0.10)' }}>
      <h2>My Items</h2>
      <form onSubmit={editId ? updateItem : addItem} style={{ marginBottom: 24 }}>
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
          required
          style={{ width: '100%', marginBottom: 10, padding: 8, borderRadius: 6, border: '1px solid #ccc' }}
        />
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
          style={{ width: '100%', marginBottom: 10, padding: 8, borderRadius: 6, border: '1px solid #ccc' }}
        />
        <button type="submit" style={{ padding: '10px 24px', borderRadius: 6, background: '#1976d2', color: '#fff', border: 'none', fontWeight: 600 }}>
          {editId ? 'Update Item' : 'Add Item'}
        </button>
        {editId && (
          <button type="button" onClick={() => { setEditId(null); setForm({ title: '', description: '' }); }} style={{ marginLeft: 12, padding: '10px 24px', borderRadius: 6, background: '#bbb', color: '#fff', border: 'none', fontWeight: 600 }}>
            Cancel
          </button>
        )}
      </form>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.length === 0 ? (
          <li style={{ textAlign: 'center', color: '#888', padding: '24px 0' }}>No items found.</li>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 16 }}>
            <thead>
              <tr style={{ background: '#e3f2fd' }}>
                <th style={{ padding: '10px', border: '1px solid #bbdefb' }}>Title</th>
                <th style={{ padding: '10px', border: '1px solid #bbdefb' }}>Description</th>
                <th style={{ padding: '10px', border: '1px solid #bbdefb' }}>Created At</th>
                <th style={{ padding: '10px', border: '1px solid #bbdefb' }}>Updated At</th>
                <th style={{ padding: '10px', border: '1px solid #bbdefb' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id} style={{ background: '#f7f7f7' }}>
                  <td style={{ padding: '10px', border: '1px solid #bbdefb' }}>{item.title}</td>
                  <td style={{ padding: '10px', border: '1px solid #bbdefb' }}>{item.description}</td>
                  <td style={{ padding: '10px', border: '1px solid #bbdefb' }}>{item.createdAt ? new Date(item.createdAt).toLocaleString() : ''}</td>
                  <td style={{ padding: '10px', border: '1px solid #bbdefb' }}>{item.updatedAt ? new Date(item.updatedAt).toLocaleString() : ''}</td>
                  <td style={{ padding: '10px', border: '1px solid #bbdefb' }}>
                    <button onClick={() => startEdit(item)} style={{ marginRight: 10, padding: '6px 16px', borderRadius: 6, background: '#64b5f6', color: '#fff', border: 'none', fontWeight: 600 }}>Edit</button>
                    <button onClick={() => deleteItem(item.id)} style={{ padding: '6px 16px', borderRadius: 6, background: '#e57373', color: '#fff', border: 'none', fontWeight: 600 }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </ul>
    </div>
  );
}

export default Items;