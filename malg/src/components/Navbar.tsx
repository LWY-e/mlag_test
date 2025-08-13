// components/Navbar.tsx

import { Link } from 'react-router-dom';

import '../css/navigation.css';
import logo1 from '@assets/logo/malg2.png';

const Navbar = () => {


  return (
    <nav className="navbar-container">
      <div className='navbar'>
        <Link to="/" className="navbar-logo">
          <img className="nav_logo1" src={logo1} alt="에코피스 로고" />
        </Link>

        <div className="navbar-menu">
          {/* <Link to="/company" className="navbar-item">
            <span>회사소개</span>
          </Link> */}

          <Link to="/product" className="navbar-item">
            <span>제품소개</span>
          </Link>

          <Link to="/notice" className="navbar-item">
            <span>공지사항</span>
          </Link>

          <Link to="/faq" className="navbar-item">
            <span>고객지원</span>
          </Link>
        </div>
        <div></div>
      </div>
    </nav>
  );
};

export default Navbar;
