import { useState } from 'react';
import { supabase } from '../supabaseClient';

const ResetPassword = () => {
  const [email, setEmail] = useState('');

  const handleReset = async (e) => {
    e.preventDefault();

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/update-password`,
    });

    if (error) {
      alert('❌ Reset failed: ' + error.message);
    } else {
      alert('✅ Reset link sent to your email');
    }
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-box">
        <h2>Reset Password</h2>
        <form onSubmit={handleReset} className="login-form">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="login-button">Send Reset Link</button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
