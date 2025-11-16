import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import App from '../App';
import AuthProvider, { useAuth } from '../auth/AuthProvider';
import SignIn from '../views/SignIn';
import ForgotPassword from '../views/ForgotPassword';
import SignOut from '../views/SignOut';
import ChangePassword from '../views/ChangePassword';
import SignUp from '../views/SignUp';

const Protected: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/signin" replace />;
  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/signout" element={<SignOut />} />
          <Route path="/change-password" element={<ChangePassword />} />
          <Route path="/" element={<Protected><App /></Protected>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default AppRoutes;