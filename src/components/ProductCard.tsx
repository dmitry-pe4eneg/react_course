import type { Product } from '../data/products.ts';
import { useCart } from '../cart/store.ts';
export function ProductCard({ product }: { product: Product }) {
  const addItem = useCart((state) => state.addItem);
  return (
    <>
      <div className="product-card-img">
        <img src={product.image} alt={product.title} />
        <span className="product-id-badge">#{product.id}</span>
      </div>
      <div className="product-card-body">
        <div className="product-card-top">
          <h3 className="product-card-title">{product.title}</h3>
          <span className="product-card-price">${product.price}</span>
        </div>
        <button type="button" className="add-to-cart-btn" onClick={() => addItem(product.id)}>
          Add to cart
        </button>
      </div>
    </>
  );
}
