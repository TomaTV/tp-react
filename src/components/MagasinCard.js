"use client";

import React from "react";
import Link from "next/link";

const MagasinCard = ({ magasin, onDelete, onEdit, isAdmin }) => {
  const productCount = magasin.products ? magasin.products.length : 0;

  return (
    <div className="rounded-lg border border-pink-200 bg-white p-4 shadow-md hover:shadow-lg transition-shadow">
      <div className="mb-3">
        <h3 className="text-lg font-bold text-gray-800">{magasin.name}</h3>
        <p className="text-sm text-gray-600">{magasin.description}</p>
        <p className="mt-2 text-xs text-pink-500 font-semibold">
          {productCount} produit{productCount !== 1 ? "s" : ""}
        </p>
      </div>
        <div className="flex gap-2">
          <Link
            href={`/magasin/${magasin.id}`}
            className="flex-1 rounded bg-green-500 px-3 py-2 text-center text-sm font-medium text-white hover:bg-green-600"
          >
            Accéder
          </Link>
          {isAdmin && (
            <>
              <button
                onClick={() => onEdit(magasin)}
                className="rounded bg-pink-400 px-3 py-2 text-sm font-medium text-white hover:bg-pink-500"
              >
                Éditer
              </button>

              <button
                onClick={() => onDelete(magasin.id)}
                className="rounded bg-red-500 px-3 py-2 text-sm font-medium text-white hover:bg-red-600"
              >
                Supprimer
              </button>
            </>
          )}
        </div>
    </div>
  );
};

export default MagasinCard;
