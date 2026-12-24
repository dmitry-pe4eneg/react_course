// oxlint-disable max-lines-per-function jsx-a11y/label-has-associated-control
export function Cart() {
  return (
    <>
      <input type="checkbox" id="cart-drawer-toggle" className="drawer-toggle" hidden />
      <label htmlFor="cart-drawer-toggle" className="drawer-backdrop" aria-hidden="true"></label>

      <aside className="cart-drawer" aria-label="Shopping cart">
        <div className="drawer-header">
          <h2>Shopping cart</h2>
          <label htmlFor="cart-drawer-toggle" className="outline secondary drawer-close-btn">
            Close
          </label>
        </div>

        <div className="drawer-body">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th className="text-center">Amount</th>
                <th className="text-right">Sum</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div className="cart-item-mini">
                    <img
                      src="https://picsum.photos/seed/shop-1/400/400"
                      alt="Mechanical Keyboard"
                    />
                    <div>
                      <div className="cart-item-title">Mechanical Keyboard</div>
                      <div className="cart-item-meta">#1 · $89.99</div>
                    </div>
                  </div>
                </td>
                <td className="text-center" aria-label="quantity">
                  <div className="qty-controls">
                    <button type="button" className="outline qty-btn">
                      -
                    </button>
                    <span className="qty-value">1</span>
                    <button type="button" className="outline qty-btn">
                      +
                    </button>
                  </div>
                </td>
                <td className="text-right">$89.99</td>
              </tr>
              <tr>
                <td>
                  <div className="cart-item-mini">
                    <img src="https://picsum.photos/seed/shop-2/400/400" alt="Wireless Mouse" />
                    <div>
                      <div className="cart-item-title">Wireless Mouse</div>
                      <div className="cart-item-meta">#2 · $49.50</div>
                    </div>
                  </div>
                </td>
                <td className="text-center" aria-label="quantity">
                  <div className="qty-controls">
                    <button type="button" className="outline qty-btn">
                      -
                    </button>
                    <span className="qty-value">1</span>
                    <button type="button" className="outline qty-btn">
                      +
                    </button>
                  </div>
                </td>
                <td className="text-right">$49.50</td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td>&nbsp</td>
                <td className="text-center">2</td>
                <td className="text-right">$139.49</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </aside>
    </>
  );
}
