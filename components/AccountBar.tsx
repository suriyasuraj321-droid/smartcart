import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';

const AccountBar: React.FC = () => {
  const navigate = useNavigate();
  const { signOut } = useAuth();

  const handleSignOut = () => {
    signOut();
    navigate('/signin');
  };

  return (
    <div className="fixed bottom-4 left-0 right-0 flex justify-center pointer-events-none">
      <div className="pointer-events-auto flex gap-3">
        <button
          onClick={() => navigate('/change-password')}
          className="bg-accent dark:bg-slate-700 text-text-secondary dark:text-slate-300 font-semibold py-2 px-4 rounded-lg hover:bg-blue-200 dark:hover:bg-slate-600"
        >
          Change Password
        </button>
        <button
          onClick={handleSignOut}
          className="bg-danger text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-700"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default AccountBar;