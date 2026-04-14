"use client";

import React, { useState } from "react";
import TodoItem from "@/components/Todo/TodoItem";

const List = ({
  items = [],
  isAdmin = false,
  onAdd,
  onDelete,
  onUpdate,
  onAddToCart,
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
      <h2 className="mb-4 text-xl font-bold text-gray-800">Liste des produits</h2>

      <FormComponent
        mode={editingItem ? "edit" : "add"}
        initialValues={editingItem}
        isAdmin={isAdmin}
        onSubmit={handleSubmit}
        onCancel={() => setEditingItem(null)}
      />

      <ul className="space-y-2">
        {items.map((item) => (
          <TodoItem
            key={item.id}
            item={item}
            isAdmin={isAdmin}
            onDelete={onDelete}
            onEdit={setEditingItem}
            onAddToCart={onAddToCart}
          />
        ))}
      </ul>
    </div>
  );
};

export default List;

