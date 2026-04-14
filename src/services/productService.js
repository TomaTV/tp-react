import { getMagasins } from "@/services/magasinService";

const MAGASINS_KEY = "magasins";

export const getProducts = (magasinId) => {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(MAGASINS_KEY);
  const magasins = data ? JSON.parse(data) : [];
  const magasin = magasins.find((m) => m.id === magasinId);
  return magasin ? magasin.products : [];
};

export const addProduct = (magasinId, product) => {
  if (typeof window === "undefined") return;
  const data = localStorage.getItem(MAGASINS_KEY);
  const magasins = data ? JSON.parse(data) : [];

  const updated = magasins.map((m) =>
    m.id === magasinId
      ? {
          ...m,
          products: [...m.products, { id: Date.now(), ...product }],
        }
      : m
  );

  localStorage.setItem(MAGASINS_KEY, JSON.stringify(updated));
};

export const deleteProduct = (magasinId, productId) => {
  if (typeof window === "undefined") return;
  const data = localStorage.getItem(MAGASINS_KEY);
  const magasins = data ? JSON.parse(data) : [];

  const updated = magasins.map((m) =>
    m.id === magasinId
      ? {
          ...m,
          products: m.products.filter((p) => p.id !== productId),
        }
      : m
  );

  localStorage.setItem(MAGASINS_KEY, JSON.stringify(updated));
};

export const updateProduct = (magasinId, productId, product) => {
  if (typeof window === "undefined") return;
  const data = localStorage.getItem(MAGASINS_KEY);
  const magasins = data ? JSON.parse(data) : [];

  const updated = magasins.map((m) =>
    m.id === magasinId
      ? {
          ...m,
          products: m.products.map((p) =>
            p.id === productId ? { ...p, ...product } : p
          ),
        }
      : m
  );

  localStorage.setItem(MAGASINS_KEY, JSON.stringify(updated));
};
