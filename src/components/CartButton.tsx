import { useCart } from '../cart/store.ts';
import {
  calculateCartCount,
  calculateCartTotal,
  type CartItem,
  getCartItems,
} from '../cart/cart.ts';

export function CartButton() {
  const items = useCart((state) => state.items);
  const cartItems: CartItem[] = getCartItems(items);
  const totalCount = calculateCartCount(cartItems);
  const totalAmount = calculateCartTotal(cartItems);
  return (
    <label htmlFor="cart-drawer-toggle" className="icon-btn cart-toggle-btn">
      Cart
      {totalCount > 0 && (
        <span className="cart-badge">
          {totalCount} / $ {totalAmount}
        </span>
      )}
    </label>
  );
}
