import { CartTableItem } from './CartTableItem.tsx';
import { useCart } from '../cart/store.ts';
import {
  calculateCartCount,
  calculateCartTotal,
  type CartItem,
  getCartItems,
} from '../cart/cart.ts';

export function CartTable() {
  //const { items, addItem, reduceItem } = useCart(state);
  const items = useCart((s) => s.items);
  const addItem = useCart((s) => s.addItem);
  const reduceItem = useCart((s) => s.reduceItem);
  const cartItems: CartItem[] = getCartItems(items);
  const totalCount = calculateCartCount(cartItems);
  const totalAmount = calculateCartTotal(cartItems);
  if (cartItems.length === 0) return <p>Your cart is empty</p>;

  return (
    <table className="cart-table">
      <thead>
        <tr>
          <th>Product</th>
          <th className="text-center">Total Count</th>
          <th className="text-right">Sum</th>
        </tr>
      </thead>
      <tbody>
        {cartItems.map((cartItem) => (
          <CartTableItem
            key={cartItem.id}
            cartItem={cartItem}
            addItem={addItem}
            reduceItem={reduceItem}
          />
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td aria-label="empty"></td>
          <td className="text-center" aria-label="Total count">
            {totalCount}
          </td>
          <td className="text-right" aria-label="Total amount">
            ${totalAmount}
          </td>
        </tr>
      </tfoot>
    </table>
  );
}
