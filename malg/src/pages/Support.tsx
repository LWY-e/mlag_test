import Sidebar from '../components/Sidebar';
import '../css/support-layout.css';

const Support = () => {
  return (
    <section>
      <div className="support-container">
        <Sidebar />
        <div className="container support">
          <h1>고객 지원 (임시)</h1>
          <p>여기에 고객 지원 관련 내용을 추가하세요.</p>
        </div>
      </div>
    </section>
  );
};

export default Support;
