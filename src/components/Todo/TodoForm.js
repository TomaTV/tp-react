"use client";

import React, { useEffect, useState } from "react";

const TodoForm = ({ mode = "add", initialValues, onSubmit, onCancel, isAdmin }) => {
	const [name, setName] = useState("");
	const [price, setPrice] = useState("");
	const [description, setDescription] = useState("");
	const [quantity, setQuantity] = useState("");

	useEffect(() => {
		if (mode === "edit" && initialValues) {
			setName(initialValues.name || "");
			setPrice(String(initialValues.price ?? ""));
			setDescription(initialValues.description || "");
			setQuantity(String(initialValues.quantity ?? ""));
		} else {
			setName("");
			setPrice("");
			setDescription("");
			setQuantity("");
		}
	}, [mode, initialValues]);

	const handleSubmit = (event) => {
		event.preventDefault();

		if (name.trim() === "") return;

		onSubmit({
			name: name.trim(),
			price: Number(price),
			description: description.trim(),
			quantity: Number(quantity),
		});

		if (mode === "add") {
			setName("");
			setPrice("");
			setDescription("");
			setQuantity("");
		}
	};

	return (
		<form onSubmit={handleSubmit} className="mb-4 flex flex-col gap-3">
			{isAdmin && (
			<>
				<input
				type="text"
				placeholder="Nom du produit"
				value={name}
				onChange={(e) => setName(e.target.value)}
				className="rounded border border-pink-300 px-3 py-2"
				/>

				<input
				type="number"
				min="0"
				step="0.01"
				placeholder="Prix"
				value={price}
				onChange={(e) => setPrice(e.target.value)}
				className="rounded border border-pink-300 px-3 py-2"
				/>

				<input
				type="text"
				placeholder="Description"
				value={description}
				onChange={(e) => setDescription(e.target.value)}
				className="rounded border border-pink-300 px-3 py-2"
				/>

				<input
				type="number"
				min="0"
				step="1"
				placeholder="Quantite"
				value={quantity}
				onChange={(e) => setQuantity(e.target.value)}
				className="rounded border border-pink-300 px-3 py-2"
				/>

				<div className="flex gap-2">
				<button
					type="submit"
					className="rounded bg-blue-500 px-4 py-2 text-sm font-semibold text-white"
				>
					{mode === "edit" ? "Enregistrer" : "Ajouter"}
				</button>

				{mode === "edit" && (
					<button
					type="button"
					onClick={onCancel}
					className="rounded bg-gray-300 px-4 py-2 text-sm font-semibold text-black"
					>
					Annuler
					</button>
				)}
				</div>
			</>
			)}
		</form>
	);
};

export default TodoForm;

