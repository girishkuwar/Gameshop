import React, { useEffect, useState } from 'react';
import './admin.css';
import { Link, Outlet, NavLink, useNavigate } from 'react-router-dom';
import supabase from '../../config/supabaseclient';

const Admin = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setAuthenticated(Boolean(localStorage.getItem('Admin')));
  }, []);

  const login = async (event) => {
    event.preventDefault();
    setLoginError('');

    if (!email.trim() || !password) {
      setLoginError('Enter your email and password.');
      return;
    }

    setLoggingIn(true);
    const { data, error } = await supabase
      .from('admin')
      .select('username,email')
      .eq('email', email.trim().toLowerCase())
      .eq('password', password)
      .maybeSingle();

    setLoggingIn(false);
    if (error || !data) {
      setLoginError('The admin details are incorrect.');
      return;
    }

    localStorage.setItem('Admin', data.username || data.email);
    setAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('Admin');
    setAuthenticated(false);
    navigate('/admin');
  };

  if (!authenticated) {
    return (
      <main className="admin-login-page">
        <form className="admin-login-card" onSubmit={login}>
          <div className="admin-login-brand">Game<span>Shop</span></div>
          <p className="admin-login-kicker">Administration</p>
          <h1>Welcome back</h1>
          <p className="admin-login-subtitle">Sign in to manage the store.</p>
          {loginError && <div className="admin-alert" role="alert">{loginError}</div>}
          <label htmlFor="admin-email">Email address</label>
          <input
            id="admin-email"
            type="email"
            autoComplete="email"
            placeholder="admin@example.com"
            onChange={(event) => setEmail(event.target.value)}
            value={email}
          />
          <label htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            onChange={(event) => setPassword(event.target.value)}
            value={password}
          />
          <button className="admin-primary-button" type="submit" disabled={loggingIn}>
            {loggingIn ? 'Signing in...' : 'Sign in'}
          </button>
          <Link className="admin-back-link" to="/">← Back to store</Link>
        </form>
      </main>
    );
  }

  const navItems = [
    ['dashboard', 'fa-solid fa-chart-line', 'Dashboard'],
    ['addgame', 'fa-solid fa-plus', 'Add game'],
    ['gamelist', 'fa-solid fa-gamepad', 'Games'],
    ['orders', 'fa-solid fa-box', 'Orders'],
    ['users', 'fa-solid fa-users', 'Customers'],
    ['bills', 'fa-solid fa-receipt', 'Payments'],
    ['contacted', 'fa-solid fa-envelope', 'Queries'],
  ];

  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar ${menuOpen ? 'is-open' : ''}`}>
        <div className="admin-brand">
          <Link to="/admin">Game<span>Shop</span></Link>
          <button className="admin-menu-close" type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu">×</button>
        </div>
        <nav className="admin-nav" aria-label="Admin navigation">
          {navItems.map(([path, icon, label]) => (
            <NavLink key={path} to={path} onClick={() => setMenuOpen(false)}>
              <i className={icon} aria-hidden="true"></i>
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <button className="admin-logout" type="button" onClick={logout}>
          <i className="fa-solid fa-arrow-right-from-bracket" aria-hidden="true"></i>
          <span>Log out</span>
        </button>
      </aside>

      {menuOpen && <button className="admin-sidebar-overlay" type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}

      <section className="admin-main">
        <header className="admin-topbar">
          <button className="admin-menu-button" type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <i className="fa-solid fa-bars"></i>
          </button>
          <Link className="admin-view-store" to="/">View store <i className="fa-solid fa-arrow-up-right-from-square"></i></Link>
          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <div>
              <strong>{localStorage.getItem('Admin')}</strong>
              <span>Administrator</span>
            </div>
          </div>
        </header>
        <main className="admin-content">
          <Outlet />
        </main>
      </section>
    </div>
  );
};

export default Admin;
