import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';

const ForgotPassword: React.FC = () => {
  const { requestPasswordReset } = useAuth();
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) { setError('Email is required'); return; }
    await requestPasswordReset(email.trim());
    setSuccess(true);
    setError(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-secondary dark:bg-slate-800 rounded-lg shadow-soft p-6">
        <h2 className="text-2xl font-bold text-text-primary dark:text-slate-100 mb-4">Forgot Password</h2>
        {!success ? (
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full bg-primary dark:bg-slate-700 dark:text-slate-200 border border-accent dark:border-slate-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-highlight"
            />
            {error && <p className="text-danger text-sm">{error}</p>}
            <button type="submit" className="w-full bg-highlight text-white font-bold py-2 rounded-lg">Send Reset Link</button>
          </form>
        ) : (
          <div className="space-y-3">
            <p className="text-text-secondary dark:text-slate-400">If the email exists, a reset link has been requested.</p>
            <Link to="/signin" className="block w-full text-center bg-accent dark:bg-slate-700 text-text-secondary dark:text-slate-300 py-2 rounded-lg">Back to Sign In</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;