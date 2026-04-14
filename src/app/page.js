"use client";

import React, { useState, useEffect } from "react";
import MagasinForm from "@/components/MagasinForm";
import MagasinCard from "@/components/MagasinCard";
import {
  getMagasins,
  createMagasin,
  deleteMagasin,
  updateMagasin,
} from "@/services/magasinService";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const [magasins, setMagasins] = useState([]);
  const [editingMagasin, setEditingMagasin] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const stored = getMagasins();
    setMagasins(stored);
  }, []);

  useEffect(() => {
    const connected = localStorage.getItem("auth") === "true";
    setIsConnected(connected);
    if (connected) {
      setIsAdmin(localStorage.getItem("isAdmin") === "true");
    }
  }, []);

  const handleAdd = (values) => {
    const newMagasin = createMagasin(values.name, values.description);
    setMagasins((prev) => [...prev, newMagasin]);
  };

  const handleDelete = (id) => {
    deleteMagasin(id);
    setMagasins((prev) => prev.filter((m) => m.id !== id));
  };

  const handleUpdate = (id, values) => {
    updateMagasin(id, values.name, values.description);
    setMagasins((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...values } : m))
    );
    setEditingMagasin(null);
  };

  const handleSubmit = (values) => {
    if (editingMagasin) {
      handleUpdate(editingMagasin.id, values);
    } else {
      handleAdd(values);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 to-purple-300 p-10 font-space-grotesk">
      {isConnected ? (
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-8">
            Bienvenue dans la boutique
          </h1>

          {isAdmin && (
            <div>
              <div className="mb-8 max-w-md">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  {editingMagasin ? "Modifier le magasin" : "Créer un magasin"}
                </h2>
              </div>

              <MagasinForm
                mode={editingMagasin ? "edit" : "add"}
                initialValues={editingMagasin}
                onSubmit={handleSubmit}
                onCancel={() => setEditingMagasin(null)}
              />
            </div>
            )}

          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Les magasins : <span className="font-normal text-sm">({magasins.length})</span>
            </h2>

            {magasins.length === 0 ? (
              <p className="text-gray-600 text-center py-10">
                Aucun magasin pour le moment
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {magasins.map((magasin) => (
                  <MagasinCard
                    key={magasin.id}
                    magasin={magasin}
                    isAdmin={isAdmin}
                    onDelete={handleDelete}
                    onEdit={setEditingMagasin}
                  />
                ))}
              </div>
            )}
          </div>
          <button className="mt-8 rounded bg-red-500 px-5 py-3 text-sm font-medium text-white hover:bg-red-600" onClick={() => {
              localStorage.removeItem("auth");
              localStorage.removeItem("isAdmin");
              router.push("/login");
            }}>
            Se déconnecter
          </button>
        </div>
      ) : (
        <div className="max-w-md mx-auto text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            Connectez-vous pour gérer vos magasins
          </h1>

          <button
            onClick={() => {
              localStorage.setItem("auth", "true");
              router.push("/login");
            }}
            className="rounded bg-pink-500 px-5 py-3 text-sm font-medium text-white hover:bg-pink-600"
          >
            Se connecter
          </button>
        </div>
      )}
    </div>
  );
}