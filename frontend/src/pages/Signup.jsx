import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { IMG_HERO, FALLBACK_HERO } from '../assets/images';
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

export default function Signup() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const bgSrc = useImageSrc(IMG_HERO, FALLBACK_HERO);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return setError('Passwords do not match.');
    if (!agreed) return setError('Please agree to the terms & conditions.');
    setError('');
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/menu');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Try again.');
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
          <h2>Join the Stack.<br />Taste the Difference.</h2>
          <p>Create your account and start customizing your perfect burger.</p>
        </div>
      </div>

      {/* Right — form panel */}
      <div className={styles.formSide}>
        <form onSubmit={handleSubmit} className={styles.formCard}>
          <h1 className={styles.formTitle}>Create account</h1>

          {error && <div className={styles.errorBox}>{error}</div>}

          <div className={styles.field}>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Name"
              required
            />
          </div>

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
              minLength={6}
              required
            />
          </div>

          <div className={styles.field}>
            <input
              type="password"
              value={form.confirm}
              onChange={(e) => setForm({ ...form, confirm: e.target.value })}
              placeholder="Confirm password"
              required
            />
          </div>

          <div className={styles.checkboxField}>
            <input
              type="checkbox"
              id="terms"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            <label htmlFor="terms">I agree to the terms &amp; conditions</label>
          </div>

          <button type="submit" disabled={loading} className={styles.submitBtn}>
            {loading ? 'Creating account...' : 'Sign up'}
          </button>

          <p className={styles.switchText}>
            Already have an account? <Link to="/login">Sign in</Link> Here
          </p>
        </form>
      </div>
    </div>
  );
}
