import { PRODUCTS } from '../data/products.ts';
import { ProductCard } from './ProductCard.tsx';

export function ProductList() {
  return (
    <section className="product-grid" aria-label="Product catalog">
      {PRODUCTS.map((product) => (
        <article className="product-card" key={product.id}>
          <ProductCard product={product} />
        </article>
      ))}
    </section>
  );
}
