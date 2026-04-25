import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { IMG_LOGIN_BG, FALLBACK_LOGIN_BG } from '../assets/images';
import Logo from '../components/Logo';
import styles from './Auth.module.css';

function useImageSrc(local, fallback) {
  const [src, setSrc] = useState(local);
  useEffect(() => {
    const img = new Image();
    img.src = local;
    img.onerror = () => setSrc(fallback);
  }, [local, fallback]);
  return src;
}

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const bgSrc = useImageSrc(IMG_LOGIN_BG, FALLBACK_LOGIN_BG);
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/menu');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.splitPage}>
      {/* Left — image panel */}
      <div className={styles.imageSide} style={{ backgroundImage: `url(${bgSrc})` }}>
        <div className={styles.imageSideOverlay} />
        <div className={styles.imageSideContent}>
          <span className={styles.imageBrand}><Logo size={36} /></span>
          <h2>The Best Burgers<br />in Town</h2>
          <p>Log in and start building your perfect stack.</p>
        </div>
      </div>

      {/* Right — form panel */}
      <div className={styles.formSide}>
        <form onSubmit={handleSubmit} className={styles.formCard}>
          <h1 className={styles.formTitle}>Log in to account</h1>

          {error && <div className={styles.errorBox}>{error}</div>}

          <div className={styles.field}>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="E-mail"
              required
            />
          </div>

          <div className={styles.field}>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Password"
              required
            />
          </div>

          <button type="submit" disabled={loading} className={styles.submitBtn}>
            {loading ? 'Logging in...' : 'Log In'}
          </button>

          <p className={styles.switchText}>
            Don't have an account? <Link to="/signup">Sign up</Link> Here
          </p>
        </form>
      </div>
    </div>
  );
}
