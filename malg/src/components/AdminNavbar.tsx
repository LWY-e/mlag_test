import { Link } from 'react-router-dom';

import '../css/navigation.css';
import logo1 from '@assets/logo/eco2.png';

const AdminNavbar = () => {

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        background: '#fff',
        color: '#222',
        zIndex: 1000,
      }}
    >
      <div className='navbar'>
        <Link to="/"><img className="nav_logo1" src={logo1} style={{ height: '40px' }} /></Link>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <Link to="/admin/notice"><span>공지사항</span></Link>
          <Link to="/admin/faq"><span>FAQ</span></Link>
          <Link to="/admin/self"><span>관리팁</span></Link>
          <Link to="/admin/qna"><span>Q&A</span></Link>
        </div>
        <div></div>
      </div>

    </nav>
  );
};

export default AdminNavbar;
