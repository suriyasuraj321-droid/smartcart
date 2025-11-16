import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';

const ChangePassword: React.FC = () => {
  const navigate = useNavigate();
  const { changePassword } = useAuth();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!next.trim()) { setError('New password is required'); return; }
    if (next !== confirm) { setError('Passwords do not match'); return; }
    try {
      await changePassword(current, next);
      setSuccess(true);
      setError(null);
    } catch (err: any) {
      setError(err?.message || 'Unable to change password');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-secondary dark:bg-slate-800 rounded-lg shadow-soft p-6">
        <h2 className="text-2xl font-bold text-text-primary dark:text-slate-100 mb-4">Change Password</h2>
        {!success ? (
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="password"
              value={current}
              onChange={(e) => setCurrent(e.target.value)}
              placeholder="Current password"
              className="w-full bg-primary dark:bg-slate-700 dark:text-slate-200 border border-accent dark:border-slate-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-highlight"
            />
            <input
              type="password"
              value={next}
              onChange={(e) => setNext(e.target.value)}
              placeholder="New password"
              className="w-full bg-primary dark:bg-slate-700 dark:text-slate-200 border border-accent dark:border-slate-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-highlight"
            />
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Confirm new password"
              className="w-full bg-primary dark:bg-slate-700 dark:text-slate-200 border border-accent dark:border-slate-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-highlight"
            />
            {error && <p className="text-danger text-sm">{error}</p>}
            <button type="submit" className="w-full bg-highlight text-white font-bold py-2 rounded-lg">Change Password</button>
          </form>
        ) : (
          <div className="space-y-3">
            <p className="text-text-secondary dark:text-slate-400">Password updated successfully.</p>
            <button onClick={() => navigate('/')} className="w-full bg-accent dark:bg-slate-700 text-text-secondary dark:text-slate-300 py-2 rounded-lg">Back to Home</button>
            <Link to="/signin" className="block text-center text-highlight">Go to Sign In</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChangePassword;