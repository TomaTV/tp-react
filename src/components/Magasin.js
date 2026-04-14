"use client";

import React, { useState } from "react";
import TodoItem from "./Todo/TodoItem";

import MagasinForm from "./formComponent";

const Magasin = ({
  items = [],
  onAdd,
    onDelete,
    onUpdate,
    FormComponent,
}) => {
  const [editingItem, setEditingItem] = useState(null);

    const handleSubmit = (values) => {
    if (editingItem) {
      onUpdate(editingItem.id, values);
      setEditingItem(null);
      return;
    }
    onAdd(values);
    };

  return (
    <div>
      <h2 className="mb-4 text-xl font-bold text-gray-800">Mes magasins</h2>
        <MagasinForm
        mode={editingItem ? "edit" : "add"}
        initialValues={editingItem}
        onSubmit={handleSubmit}
        onCancel={() => setEditingItem(null)}
      />
        <ul className="space-y-2">
        {items.map((item) => (
          <TodoItem
            key={item.id}
            item={item}
            onDelete={onDelete}
            onEdit={setEditingItem}
            />
        ))}
      </ul>
    </div>
  );
};

export default Magasin;