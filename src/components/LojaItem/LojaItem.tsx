import type { Product } from "../../interface/Product";
import "./LojaItem.css";

interface LojaItemProps {
  product: Product;
  onRemove: (id: number) => void;
}

export function LojaItem({ product, onRemove }: LojaItemProps) {
  return (
    <li className="loja-item">
      <span className="item-name">{product.name}</span>
      <span className="item-quantity">Qtd: {product.quantity}</span>
      <button onClick={() => onRemove(product.id)}>Remover Item</button>
    </li>
  );
}
