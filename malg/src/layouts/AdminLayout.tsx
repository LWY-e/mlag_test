// layouts/AdminLayout.tsx

import { Outlet, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import AdminNavbar from '../components/AdminNavbar';
import Footer from '../components/Footer';

const AdminLayout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin');
    if (isAdmin !== 'true') {
      navigate('/admin/login');
    }
  }, [navigate]);

  return (
    <>
      <AdminNavbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default AdminLayout;
