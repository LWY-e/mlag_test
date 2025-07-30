// components/Navbar.tsx

import { Link } from 'react-router-dom';
import { useState } from 'react';

import '../css/navigation.css';
import logo1 from '@assets/logo/eco2.png';
import product from '@assets/product/product_sub.png'

const Navbar = () => {
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);

  const handleMouseEnter = (menu: string) => {
    setHoveredMenu(menu);
  };

  const handleMouseLeave = () => {
    setHoveredMenu(null);
  };

  return (
    <nav className="navbar-container">
      <div className='navbar'>
        <Link to="/" className="navbar-logo">
          <img className="nav_logo1" src={logo1} alt="에코피스 로고" />
        </Link>
        
        <div className="navbar-menu">
          <div 
            className="navbar-item"
            onMouseEnter={() => handleMouseEnter('product')}
            onMouseLeave={handleMouseLeave}
            style={{ position: 'relative' }}
          >
            <span>제품</span>
            {hoveredMenu === 'product' && (
              <div className={`dropdown product-dropdown ${hoveredMenu === 'product' ? 'show' : ''}`}>
                <Link to="/product" className="dropdown-item">
                  <div className="product-item">
                    <img src={product} alt="Riparium Filter" />
                    <h4>Riparium Filter</h4>
                  </div>
                </Link>
              </div>
            )}
          </div>
          
          <div 
            className="navbar-item"
            onMouseEnter={() => handleMouseEnter('support')}
            onMouseLeave={handleMouseLeave}
            style={{ position: 'relative' }}
          >
            <span>고객지원</span>
            {hoveredMenu === 'support' && (
              <div className={`dropdown support-dropdown ${hoveredMenu === 'support' ? 'show' : ''}`}>
                <div className="dropdown-section">
                  <h4>제품사용지원</h4>
                  <Link to="/faq" className="dropdown-link">
                    <h5>자주묻는질문</h5>
                  </Link>
                  <a
                    href="/사용자설명서.pdf"
                    download="사용자설명서.pdf"
                    className="dropdown-link"
                  >
                    <h5>제품 사용설명서</h5>
                  </a>
                  <Link to="/self" className="dropdown-link">
                    <h5>스스로 관리팁</h5>
                  </Link>
                </div>
                <div className="dropdown-section">
                  <h4>문의지원</h4>
                  <Link to="/contact" className="dropdown-link">
                    <h5>1:1 문의하기</h5>
                  </Link>
                  <a 
                    href="https://pf.kakao.com/_xcCVwn" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="dropdown-link"
                  >
                    <h5>카카오톡 상담</h5>
                  </a>
                  <Link to="/faq" className="dropdown-link">
                    <h5>고객센터</h5>
                  </Link>
                </div>
              </div>
            )}
          </div>
          
          <Link to="/notice" className="navbar-item">
            <span>공지사항</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
