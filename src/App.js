// src/App.js
import { useState, useEffect } from 'react';
import axios from 'axios';
import ItemList from './components/ItemList';
import AddItemForm from './components/AddItemForm';

function App() {
  const [items, setItems] = useState([]);

  // Fetch all items from backend
  useEffect(() => {
    axios.get('http://localhost:5000/api/items')
      .then(res => setItems(res.data))
      .catch(err => console.error('Error fetching items:', err));
  }, []);

  // Add new item to list
  const addItem = newItem => {
    setItems(prev => [newItem, ...prev]);
  };

  return (
    <div className="App">
      <h1>Capstone Items</h1>
      <AddItemForm onAdd={addItem} />
      <ItemList items={items} />
    </div>
  );
}

export default App;
