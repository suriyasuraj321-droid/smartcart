import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';

const SignOut: React.FC = () => {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    signOut();
    navigate('/signin', { replace: true });
  }, [signOut, navigate]);
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-text-secondary dark:text-slate-400">Signing out...</div>
    </div>
  );
};

export default SignOut;