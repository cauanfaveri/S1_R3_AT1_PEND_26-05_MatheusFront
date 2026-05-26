import { useState } from "react";
import "./App.css";
import type { Product } from "./interface/Product";

import { LojaForm } from "./components/LojaForm/LojaForm"; 
import { LojaLista } from "./components/LojaLista/LojaLista";

function App() {
  const [items, setItems] = useState<Product[]>([]);

  function handleAddItem(product: Product) {
    setItems([...items, product]);
  }

  function handleRemoveItem(id: number) {
    const updatedItems = items.filter((item) => {
      return item.id !== id;
    });
    setItems(updatedItems);
  }

  return (
    <div className="container">
      <h1>Lista de Compras - Loja do Cauan 😏</h1>
      <LojaForm onAddItem={handleAddItem} />
      <LojaLista items={items} onRemoveItem={handleRemoveItem} />
    </div>
  );
}

export default App;
