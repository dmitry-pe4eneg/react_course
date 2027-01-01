import { CartTable } from './CartTable.tsx';

export function Cart() {
  return (
    <>
      <input type="checkbox" id="cart-drawer-toggle" className="drawer-toggle" hidden />
      <label
        htmlFor="cart-drawer-toggle"
        className="drawer-backdrop"
        aria-hidden="true"
        aria-label="Close"
      ></label>
      <aside className="cart-drawer" aria-label="Shopping cart">
        <div className="drawer-header">
          <h2>Shopping cart</h2>
          <label htmlFor="cart-drawer-toggle" className="outline secondary drawer-close-btn">
            Close
          </label>
        </div>
        <div className="drawer-body">
          <CartTable />
        </div>
      </aside>
    </>
  );
}
