import { Link, useLocation } from 'react-router-dom';
import '../css/sidebar.css'; // Sidebar 전용 CSS 파일

const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="sidebar-container">
      <ul className="sidebar-menu">
        <h3>제품 사용 지원</h3>
        <li className={location.pathname.startsWith('/faq') ? 'active' : ''}>
          <h4><Link to="/faq">자주 묻는 질문</Link></h4>
        </li>
        <li className={location.pathname.startsWith('/self') ? 'active' : ''}>
          <h4><Link to="/self">스스로 관리팁</Link></h4>
        </li>
        <li>
          <h4>
            <a
              href="/사용자설명서.pdf"
              download="사용자설명서.pdf"
              className="dropdown-link"
            >
              제품 사용설명서
            </a>
          </h4>
        </li>
      </ul>

      <ul className="sidebar-menu">
        <h3>문의 지원</h3>
        <h4>
          <li className={location.pathname.startsWith('/contact') ? 'active' : ''}>
            <Link to="/contact">1:1 문의하기</Link>
          </li>
        </h4>
        <li>
          <h4>
            <Link to="https://pf.kakao.com/_xcCVwn">카카오톡 상담</Link>
          </h4>
        </li>
        {/* <h4>
          <li>
            <Link to="">고객센터</Link>
          </li>
        </h4> */}
      </ul>
    </div>
  );
};

export default Sidebar;
