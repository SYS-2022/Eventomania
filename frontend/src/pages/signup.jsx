import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/AdminLogin.css'; // Reusing existing CSS
import { SiGoogle } from 'react-icons/si';
import { supabase } from '../supabaseClient';

const SignUp = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Handle manual signup
  const handleManualSignup = (e) => {
    e.preventDefault();

    const existingUsers = JSON.parse(localStorage.getItem('demoUsers')) || {};

    if (existingUsers[email]) {
      alert('Account already exists. Please log in.');
    } else {
      existingUsers[email] = password;
      localStorage.setItem('demoUsers', JSON.stringify(existingUsers));
      alert('Account created successfully!');
      navigate('/');
    }
  };

  // Handle Google Signup
  const handleGoogleSignup = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    });

    if (error) {
      alert('Google Signup failed: ' + error.message);
    }
  };

  // Auto-redirect if already logged in via Google
  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();

      if (session) {
        navigate('/');
      }
    };

    checkSession();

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
        <h2>Sign Up</h2>

        <form onSubmit={handleManualSignup} className="login-form">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Create Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="login-button">Sign Up</button>
        </form>

        <div className="divider">OR</div>

        <button onClick={handleGoogleSignup} className="google-button">
          <SiGoogle className="google-icon" />
          Sign up with Google
        </button>

        <p className="Signup-text">
          Already have an account? <a href="/login">Login here</a>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
