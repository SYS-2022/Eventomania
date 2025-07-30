import { supabase } from '../supabaseClient';
import '../styles/AdminLogin.css';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SiGoogle } from 'react-icons/si';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleManualLogin = async (e) => {
    e.preventDefault();

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert('❌ Invalid credentials: ' + error.message);
      return;
    }

    const user = data.user;

    const { data: userData, error: fetchError } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single();

    if (fetchError) {
      console.error('⚠️ Failed to fetch role:', fetchError.message);
    }

    const role = userData?.role || 'user';
    localStorage.setItem('role', role);
    role === 'admin'
      ? localStorage.setItem('isAdmin', 'true')
      : localStorage.removeItem('isAdmin');

    navigate('/');
  };

  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    });

    if (error) {
      alert('❌ Google login failed: ' + error.message);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();

    if (!email) {
      alert('Please enter your email above to receive a reset link.');
      return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + '/reset-password',
    });

    if (error) {
      alert('❌ Error sending reset email: ' + error.message);
    } else {
      alert('📧 Password reset email sent! Check your inbox.');
    }
  };

  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' && session) {
          const user = session.user;
          const { data: userData } = await supabase
            .from('users')
            .select('role')
            .eq('id', user.id)
            .single();

          const role = userData?.role || 'user';
          localStorage.setItem('role', role);

          role === 'admin'
            ? localStorage.setItem('isAdmin', 'true')
            : localStorage.removeItem('isAdmin');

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

          <div className="input-wrapper">
            <input
              type={showPassword ? 'text' : 'password'}
              className="password-input"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span
              className="toggle-icon"
              onClick={() => setShowPassword((prev) => !prev)}
              title={showPassword ? 'Hide Password' : 'Show Password'}
            >
              {showPassword ? '🙈' : '🙉'}
            </span>
          </div>

          <p className="forgot-password-text">
            <a href="#" onClick={handleForgotPassword}>
              Forgot Password?
            </a>
          </p>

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
