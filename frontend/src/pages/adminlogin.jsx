import { supabase } from '../supabaseClient';
import '../styles/AdminLogin.css';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SiGoogle } from 'react-icons/si'; // React icon import

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Hardcoded demo users
  const demoUsers = {
    'admin@example.com': 'admin123',
    'user@example.com': 'user123',
  };

  const handleManualLogin = (e) => {
    e.preventDefault();
    const validPassword = demoUsers[email];

    if (validPassword && password === validPassword) {
      const role = email === 'admin@example.com' ? 'admin' : 'user';

      localStorage.setItem('role', role);
      if (role === 'admin') {
        localStorage.setItem('isAdmin', 'true');
      } else {
        localStorage.removeItem('isAdmin');
      }

      navigate('/');
    } else {
      alert('Invalid credentials');
    }
  };

  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    });

    if (error) {
      alert('Google login failed: ' + error.message);
    }
  };

  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' && session) {
          const user = session.user;
          const role = user.user_metadata?.role || 'user';

          localStorage.setItem('role', role);
          if (role === 'admin') {
            localStorage.setItem('isAdmin', 'true');
          } else {
            localStorage.removeItem('isAdmin');
          }

          navigate('/');
        }
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [navigate]);

  return (
    <div className="admin-login-container">
      <div className="admin-login-box">
        <h2>Admin Login</h2>

        <form onSubmit={handleManualLogin} className="login-form">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="login-button">Login</button>
        </form>

        <div className="divider">OR</div>

        <button onClick={handleGoogleLogin} className="google-button">

        <SiGoogle className="google-icon" />
          Sign in with Google
        </button>
        <p className="signup-text">
  Don't have an account? <a href="/signup">Sign up here</a>
</p>
      </div>
    </div>
  );
};

export default AdminLogin;
