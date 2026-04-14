const MAGASINS_KEY = "magasins";

export const getMagasins = () => {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(MAGASINS_KEY);
  return data ? JSON.parse(data) : [];
};

export const getMagasinById = (id) => {
  const magasins = getMagasins();
  return magasins.find((m) => m.id === id);
};

export const createMagasin = (name, description) => {
  const magasins = getMagasins();
  const newMagasin = {
    id: Date.now(),
    name,
    description,
    products: [],
  };
  magasins.push(newMagasin);
  localStorage.setItem(MAGASINS_KEY, JSON.stringify(magasins));
  return newMagasin;
};

export const deleteMagasin = (id) => {
  const magasins = getMagasins();
  const updated = magasins.filter((m) => m.id !== id);
  localStorage.setItem(MAGASINS_KEY, JSON.stringify(updated));
};

export const updateMagasin = (id, name, description) => {
  const magasins = getMagasins();
  const updated = magasins.map((m) =>
    m.id === id ? { ...m, name, description } : m
  );
  localStorage.setItem(MAGASINS_KEY, JSON.stringify(updated));
};
