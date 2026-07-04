import React, { useState } from 'react';
import AdminLogin from '../components/AdminLogin';
import AdminDashboard from '../components/AdminDashboard';
import FloatingBackground from '../components/FloatingBackground';

function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <div className="min-h-screen bg-fairyBlue-50 dark:bg-slate-900 transition-colors duration-500 pb-20 relative overflow-hidden">
      <FloatingBackground />
      <div className="relative z-10">
        {isAuthenticated ? (
          <AdminDashboard />
        ) : (
          <AdminLogin onLogin={() => setIsAuthenticated(true)} />
        )}
      </div>
    </div>
  );
}
export default AdminPanel;
