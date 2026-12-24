import type { Product } from '../data/products.ts';
export function ProductCard({ product }: { product: Product }) {
  return (
    <>
      <div className="product-card-img">
        <img src={product.image} alt={product.title} />
        <span className="product-id-badge">#{product.id}</span>
      </div>
      <div className="product-card-body">
        <div className="product-card-top">
          <h3 className="product-card-title">{product.title}</h3>
          <span className="product-card-price">{product.price}</span>
        </div>
        {/*<p className="product-card-desc">*/}
        {/*    {product.description}*/}
        {/*</p>*/}
        <button type="button" className="add-to-cart-btn">
          Add to cart
        </button>
      </div>
    </>
  );
}
