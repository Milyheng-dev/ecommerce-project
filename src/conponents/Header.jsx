import { Link } from 'react-router';
import './header.css';
import Profile from './Profile';

function Header({ cartItems }) {
    let cartQuantity = 0;
    cartItems.forEach((cart) => {
        cartQuantity += cart.quantity;
    });
    return (
      <>
        <div className="header">
          <div className="left-section">
            <Link to="/" className="header-link">
              <img
                className="logo"
                src="https://ik.imagekit.io/dfg52xsnm/Image-project/logo/logo.webp?updatedAt=1796216486719"
              />
              <img className="mobile-logo" src="images/mobile-logo-white.png" />
            </Link>
          </div>

          <div className="middle-section">
            <input className="search-bar" type="text" placeholder="Search" />

            <button className="search-button">
              <img
                className="search-icon"
                src="https://ik.imagekit.io/dfg52xsnm/Image-project/icon/_Pngtree_white%20direction%20arrow%20right%20icon_4539096.png"
              />
            </button>
          </div>

          <div className="right-section">
            <Link className="cart-link header-link" to="/checkout">
              <img className="cart-icon" src="images/icons/cart-icon.png" />
              <div className="cart-quantity">{cartQuantity}</div>
              <div className="cart-text">Save</div>
            </Link>
            <Profile />
          </div>
        </div>
      </>
    );
}

export default Header;