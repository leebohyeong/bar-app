import { Link, NavLink } from "react-router";
import { useCart } from "../contexts/CartContext";

const Header = () => {
  const { cartCount } = useCart();
  return (
    <header className="header">
      <h1 className="logo">
        <Link to="/">혼술 BAR</Link>
      </h1>

      <nav className="nav">
        <NavLink to="/" end>
          메뉴
        </NavLink>
        <NavLink to="/cart">
          장바구니
          <span className="badge">{cartCount}</span>
        </NavLink>
      </nav>
    </header>
  );
};

export default Header;
