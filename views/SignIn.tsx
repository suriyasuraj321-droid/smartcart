import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';

const SignIn: React.FC = () => {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) { setError('Email is required'); return; }
    if (!password) { setError('Password is required'); return; }
    try {
      await signIn(email.trim(), password);
      navigate('/');
    } catch (err: any) {
      setError(err?.message || 'Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="text-center mb-6">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-highlight">SmartCart</h1>
        <p className="text-text-secondary dark:text-slate-400 mt-2">Add items and track your spending</p>
      </div>
      <div className="w-full max-w-sm bg-secondary dark:bg-slate-800 rounded-lg shadow-soft p-6">
        <h2 className="text-2xl font-bold text-text-primary dark:text-slate-100 mb-4">Sign In</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full bg-primary dark:bg-slate-700 dark:text-slate-200 border border-accent dark:border-slate-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-highlight"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full bg-primary dark:bg-slate-700 dark:text-slate-200 border border-accent dark:border-slate-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-highlight"
          />
          {error && <p className="text-danger text-sm">{error}</p>}
          <button type="submit" className="w-full bg-highlight text-white font-bold py-2 rounded-lg">Sign In</button>
        </form>
        <div className="flex justify-between mt-4 text-sm">
          <Link to="/forgot-password" className="text-highlight">Forgot password?</Link>
          <Link to="/signup" className="text-highlight">Create account</Link>
        </div>
      </div>
    </div>
  );
};

export default SignIn;