import type { CartItem } from '../cart/cart.ts';
interface CartTableItemProps {
  cartItem: CartItem;
  addItem: (id: number) => void;
  reduceItem: (id: number) => void;
}
export function CartTableItem({ cartItem, addItem, reduceItem }: CartTableItemProps) {
  return (
    <tr key={cartItem.id}>
      <td>
        <div className="cart-item-mini">
          <img src={cartItem.image} alt={cartItem.title} />
          <div>
            <div className="cart-item-title">{cartItem.title}</div>
            <div className="cart-item-meta">
              #{cartItem.id} · ${cartItem.price}
            </div>
          </div>
        </div>
      </td>
      <td className="text-center" aria-label="quantity">
        <div className="qty-controls">
          <button type="button" className="outline qty-btn" onClick={() => reduceItem(cartItem.id)}>
            -
          </button>
          <span className="qty-value">{cartItem.quantity}</span>
          <button type="button" className="outline qty-btn" onClick={() => addItem(cartItem.id)}>
            +
          </button>
        </div>
      </td>
      <td className="text-right">${Math.round(cartItem.price * cartItem.quantity * 100) / 100}</td>
    </tr>
  );
}
