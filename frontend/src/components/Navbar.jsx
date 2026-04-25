import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import Logo from './Logo';
import { IMG_LOGO } from '../assets/images';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const [logoSrc, setLogoSrc] = useState(IMG_LOGO);
  const [useImgLogo, setUseImgLogo] = useState(true);

  useEffect(() => {
    const img = new Image();
    img.src = IMG_LOGO;
    img.onerror = () => setUseImgLogo(false);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.brand}>
        {useImgLogo
          ? <img src={logoSrc} alt="BurgerStack" className={styles.logoImg} onError={() => setUseImgLogo(false)} />
          : <Logo size={44} />
        }
      </Link>

      <ul className={styles.links}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/menu">Menu</Link></li>
        <li><Link to="/about">About</Link></li>
        {user ? (
          <>
            <li>
              <Link to="/cart" className={styles.cartLink}>
                Cart {cart.length > 0 && <span className={styles.badge}>{cart.length}</span>}
              </Link>
            </li>
            <li><button onClick={handleLogout} className={styles.logoutBtn}>Logout</button></li>
          </>
        ) : (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup" className={styles.signupBtn}>Sign Up</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
}
