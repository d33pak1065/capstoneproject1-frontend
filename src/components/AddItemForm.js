import { useState } from 'react';
import axios from 'axios';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    if (!name) return;

    try {
      const res = await axios.post('https://capstoneproject1-backend.onrender.com/api/items', { name });
      onAdd(res.data);
      setName('');
    } catch (err) {
      console.error('Failed to add item:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Enter item"
      />
      <button type="submit">Add</button>
    </form>
  );
}
