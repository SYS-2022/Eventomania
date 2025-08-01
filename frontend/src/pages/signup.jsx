import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/AdminLogin.css';
import { SiGoogle } from 'react-icons/si';
import { supabase } from '../supabaseClient';

const SignUp = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');// ADD THIS:
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState('');

  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);
  const toggleConfirmPasswordVisibility = () => setShowConfirmPassword((prev) => !prev);

  // 🔐 Evaluate Password Strength
  const evaluatePasswordStrength = (pwd) => {
    if (pwd.length < 6) return 'Weak';
    if (pwd.match(/[A-Z]/) && pwd.match(/[0-9]/) && pwd.match(/[^A-Za-z0-9]/)) return 'Strong';
    if (pwd.match(/[0-9]/) && pwd.length >= 6) return 'Moderate';
    return 'Weak';
  };

  useEffect(() => {
    setPasswordStrength(evaluatePasswordStrength(password));
  }, [password]);

  const handleManualSignup = async (e) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    alert('❌ Passwords do not match.');
    return;
  }

  if (passwordStrength === 'Weak') {
    alert('⚠️ Password is too weak. Please choose a stronger one.');
    return;
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${window.location.origin}/`,
      data: {
        name: name, // ✅ Add this for user_metadata
      },
    },
  });

  if (error) {
    alert('❌ Signup failed: ' + error.message);
    return;
  }

  if (data.user) {
    const { error: insertError } = await supabase
      .from('users')
      .insert({
        id: data.user.id,
        email: data.user.email,
        name: name,
        role: 'user',
      });

    if (insertError) {
      console.error("⚠️ Error saving profile:", insertError.message);
    }
  }

  alert('✅ Confirmation email sent! Please verify your email to login.');
  setEmail('');
  setPassword('');
  setConfirmPassword('');
  setName('');
};


  const handleGoogleSignup = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    });

    if (error) alert('Google Signup failed: ' + error.message);
  };

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) navigate('/');
    };

    checkSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' && session) {
          localStorage.setItem('role', 'user');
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
           {/* Name Field */}
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* Password Field */}
          <div className="input-wrapper">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Create Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="password-input"
            />
            <span
              onClick={togglePasswordVisibility}
              className="toggle-icon"
              title={showPassword ? 'Hide Password' : 'Show Password'}
            >
              {showPassword ? '🙈' : '🙉'}
            </span>
          </div>

          {/* Password Strength Indicator */}
          {password && (
            <p style={{
              color: passwordStrength === 'Strong' ? 'limegreen' :
                     passwordStrength === 'Moderate' ? 'orange' :
                     'red',
              fontWeight: 'bold',
              marginBottom: '4px',
              textAlign: 'left'
            }}>
              Password Strength: {passwordStrength}
            </p>
          )}

          {/* Confirm Password Field */}
          <div className="input-wrapper">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="password-input"
            />
            <span
              onClick={toggleConfirmPasswordVisibility}
              className="toggle-icon"
              title={showConfirmPassword ? 'Hide Password' : 'Show Password'}
            >
              {showConfirmPassword ? '🙈' : '🙉'}
            </span>
          </div>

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
