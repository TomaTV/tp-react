"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import List from "@/components/Todo/List";
import TodoForm from "@/components/Todo/TodoForm";
import { getMagasinById } from "@/services/magasinService";
import { getProducts, addProduct, deleteProduct, updateProduct } from "@/services/productService";

export default function MagasinPage() {
  const params = useParams();
  const router = useRouter();
  const magasinId = parseInt(params.id);

  const [magasin, setMagasin] = useState(null);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  // Charger le magasin et ses produits
  useEffect(() => {
    const magasinData = getMagasinById(magasinId);
    if (!magasinData) {
      router.push("/");
      return;
    }
    setMagasin(magasinData);
    setProducts(getProducts(magasinId));
    setLoading(false);
  }, [magasinId, router]);

  // Charger isAdmin depuis localStorage
  useEffect(() => {
    setIsAdmin(localStorage.getItem("isAdmin") === "true");
  }, []);

  const handleAdd = (values) => {
    addProduct(magasinId, values);
    setProducts((prev) => [
      ...prev,
      { id: Date.now(), ...values },
    ]);
  };

  const handleDelete = (productId) => {
    deleteProduct(magasinId, productId);
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const handleUpdate = (productId, values) => {
    updateProduct(magasinId, productId, values);
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, ...values } : p
      )
    );
  };

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, cartQuantity: item.cartQuantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, cartQuantity: 1 }];
    });
  };

  const handleRemoveFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleUpdateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, cartQuantity: quantity } : item
      )
    );
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.cartQuantity), 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Chargement...</p>
      </div>
    );
  }

  if (!magasin) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Magasin non trouvé</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen gap-10 bg-gradient-to-br from-pink-300 to-purple-300 p-10 font-space-grotesk">
      {/* Section Produits */}
      <div className="flex-1">
        <Link
          href="/"
          className="inline-block mb-4 text-black hover:text-pink-500 font-medium"
        >
          Retour aux magasins
        </Link>

        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          {magasin.name}
        </h1>
        <p className="text-gray-600 mb-8">{magasin.description}</p>

        <List
          items={products}
          isAdmin={isAdmin}
          onAdd={handleAdd}
          onDelete={handleDelete}
          onUpdate={handleUpdate}
          onAddToCart={handleAddToCart}
          FormComponent={TodoForm}
        />
      </div>

      {/* Section Panier */}
      <div className="w-80 sticky top-10 h-fit">
        <div className="rounded-lg bg-white p-5 shadow-lg border border-pink-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Panier</h2>

          {cart.length === 0 ? (
            <p className="text-gray-500 text-center py-8">Panier vide</p>
          ) : (
            <>
              <ul className="space-y-3 mb-4">
                {cart.map((item) => (
                  <li key={item.id} className="flex flex-col gap-2 pb-3 border-b border-gray-200">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-gray-800">{item.name}</p>
                        <p className="text-sm text-gray-600">{item.price}€ x {item.cartQuantity}</p>
                      </div>
                      <p className="font-bold text-pink-500">
                        {(item.price * item.cartQuantity).toFixed(2)}€
                      </p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <button
                        onClick={() => handleUpdateCartQuantity(item.id, item.cartQuantity - 1)}
                        className="px-2 py-1 bg-gray-300 rounded text-sm"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min="1"
                        value={item.cartQuantity}
                        onChange={(e) => handleUpdateCartQuantity(item.id, Number(e.target.value))}
                        className="w-12 text-center border border-gray-300 rounded py-1 text-sm"
                      />
                      <button
                        onClick={() => handleUpdateCartQuantity(item.id, item.cartQuantity + 1)}
                        className="px-2 py-1 bg-gray-300 rounded text-sm"
                      >
                        +
                      </button>
                      <button
                        onClick={() => handleRemoveFromCart(item.id)}
                        className="ml-auto px-2 py-1 bg-red-400 text-white rounded text-sm"
                      >
                        Retirer
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="border-t border-gray-300 pt-3">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-bold text-gray-800">Total:</span>
                  <span className="text-2xl font-bold text-pink-500">
                    {cartTotal.toFixed(2)}€
                  </span>
                </div>
                <button className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded">
                  Valider panier
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
