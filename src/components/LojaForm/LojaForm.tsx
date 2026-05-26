import { useState } from "react";
import type { Product } from "../../interface/Product";
import "./LojaForm.css";

interface LojaFormProps {
  onAddItem: (product: Product) => void;
}

export function LojaForm({ onAddItem }: LojaFormProps) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");

  function handleAdd() {
    if (!name.trim() || !quantity) return;

    const newProduct: Product = {
      id: Date.now(),
      name: name.trim(),
      quantity: Number(quantity),
    };

    onAddItem(newProduct);
    setName("");
    setQuantity("");
  }

  return (
    <div className="form">
      <input
        type="text"
        placeholder="Nome do produto"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Quantidade"
        min={1}
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />
      <button onClick={handleAdd}>Adicionar</button>
    </div>
  );
}
