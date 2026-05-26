import type { Product } from "../../interface/Product";
import { LojaItem } from "../LojaItem/LojaItem";
import "./LojaLista.css";

interface LojaListaProps {
  items: Product[];
  onRemoveItem: (id: number) => void;
}

export function LojaLista({ items, onRemoveItem }: LojaListaProps) {
  return (
    <div className="loja-lista">
      <h2>Lista de Compras ({items.length} itens)</h2>
      {items.length === 0 ? (
        <p className="empty">Não tem item na lista.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <LojaItem key={item.id} product={item} onRemove={onRemoveItem} />
          ))}
        </ul>
      )}
    </div>
  );
}
