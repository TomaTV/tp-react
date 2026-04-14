"use client";

import React from "react";

const TodoItem = ({ item, onDelete, onEdit, onAddToCart, isAdmin }) => {

	
	return (
		<li className="flex flex-col gap-2 rounded border border-gray-200 bg-white px-4 py-3">
			<div className="flex justify-between items-start">
				<div className="flex-1">
					<h3 className="font-bold text-gray-800">{item.name}</h3>
					<p className="text-sm text-gray-600">{item.description}</p>
				</div>
				<div className="text-right">
					<p className="font-bold text-pink-500">{item.price}€</p>
					<p className="text-xs text-gray-500">Stock: {item.quantity}</p>
				</div>
			</div>

			<div className="flex gap-2 justify-end">
				{onAddToCart && (
					<button
						onClick={() => onAddToCart(item)}
						className="rounded bg-green-500 px-3 py-1 text-sm font-medium text-white hover:bg-green-600"
					>
						Ajouter panier
					</button>
				)}
				{isAdmin && (
					<button
						onClick={() => onEdit(item)}
						className="rounded bg-pink-400 px-3 py-1 text-sm font-medium text-white"
					>
						Modifier
					</button>
				)}
				{isAdmin && (
					<button
						onClick={() => onDelete(item.id)}
						className="rounded bg-purple-500 px-3 py-1 text-sm font-medium text-white"
					>
						Supprimer
					</button>
				)}
			</div>
		</li>
	);
};

export default TodoItem;