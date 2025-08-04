// src/components/ItemList.js

import React from 'react';

export default function ItemList({ items }) {
  if (items.length === 0) {
    return <p>No items yet. Add something!</p>;
  }

  return (
    <ul>
      {items.map(item => (
        <li key={item._id}>{item.name}</li>
      ))}
    </ul>
  );
}
