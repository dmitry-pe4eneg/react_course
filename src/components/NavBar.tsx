import { ThemeToggle } from './ThemeToggle.tsx';
import { CartButton } from './CartButton.tsx';

export function NavBar() {
  return (
    <header className="shop-header">
      <div className="container">
        <nav>
          <ul>
            <li className="brand-title">Mini-shop</li>
          </ul>
          <ul>
            <li>
              <ThemeToggle />
            </li>
            <li>
              <CartButton />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
