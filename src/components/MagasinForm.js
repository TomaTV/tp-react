"use client";

import React, { useEffect, useState } from "react";

const MagasinForm = ({ mode = "add", initialValues, onSubmit, onCancel }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (mode === "edit" && initialValues) {
      setName(initialValues.name || "");
      setDescription(initialValues.description || "");
    } else {
      setName("");
      setDescription("");
    }
  }, [mode, initialValues]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (name.trim() === "") return;

    onSubmit({
      name: name.trim(),
      description: description.trim(),
    });

    if (mode === "add") {
      setName("");
      setDescription("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 flex flex-col gap-3">
      <input
        type="text"
        placeholder="Nom du magasin"
        value={name}
        onChange={(event) => setName(event.target.value)}
        className="rounded border border-pink-300 px-3 py-2"
      />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        className="rounded border border-pink-300 px-3 py-2"
      />


      <div className="flex gap-2">
        <button
          type="submit"
          className="rounded bg-blue-500 px-4 py-2 text-sm font-semibold text-white"
        >
          {mode === "edit" ? "Enregistrer" : "Créer magasin"}
        </button>

        {mode === "edit" ? (
          <button
            type="button"
            onClick={onCancel}
            className="rounded bg-gray-300 px-4 py-2 text-sm font-semibold text-black"
          >
            Annuler
          </button>
        ) : null}
      </div>
    </form>
  );
};

export default MagasinForm;
