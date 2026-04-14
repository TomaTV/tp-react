// MagasinForm.js
"use client";

import { useEffect, useState } from "react";

const MagasinForm = ({ onSubmit, initialValues, mode }) => {
  const [name, setName] = useState(initialValues?.name || "");
    
    useEffect(() => {
        setName(initialValues?.name || "");
    }, [initialValues]);


    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({
            name: name,
        });
    };

    return (
        <form onSubmit={handleSubmit}>
        <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nom du magasin"
        />
        <button type="submit">
            {mode === "edit" ? "Modifier" : "Ajouter"}
        </button>
        </form>
    );
};

export default MagasinForm;

