import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // 라우팅을 위한 훅
import '../css/faq.css';

interface NoticeItem {
  id: number;
  title: string;
  created_at: string;
}

const Notice = () => {
  const [notices, setNotices] = useState<NoticeItem[]>([]);
  const [searchTerm, setSearchTerm] = useState(''); // 검색어 상태 추가
  const [currentPage, setCurrentPage] = useState(1);
  const noticesPerPage = 10;
  const navigate = useNavigate();

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const response = await axios.get('/notice/list');
        setNotices(response.data);
      } catch (error) {
        console.error('공지사항 불러오기 실패:', error);
      }
    };

    fetchNotices();
  }, []);

  const handleClick = (id: number) => {
    navigate(`/notice/${id}`);
  };

  // 검색어에 따라 공지사항 필터링
  const filteredNotices = Array.isArray(notices) ? notices.filter(notice =>
    notice.title.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  // Get current notices for pagination
  const indexOfLastNotice = currentPage * noticesPerPage;
  const indexOfFirstNotice = indexOfLastNotice - noticesPerPage;
  const currentNotices = filteredNotices.slice(indexOfFirstNotice, indexOfLastNotice);

  // Change page
  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  const pageNumbers = [];
  for (let i = 1; i <= Math.ceil(filteredNotices.length / noticesPerPage); i++) {
    pageNumbers.push(i);
  }

  return (
    <section>
      <div className="container notice">
        <div>
          <h1 style={{ padding: '3rem 1rem' }}>공지사항</h1>
          <div style={{ marginBottom: '20px', padding: '0 1rem' }}>
            <input
              type="text"
              placeholder="검색어를 입력해 주세요."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1); // 검색 시 첫 페이지로 이동
              }}
              style={{
                width: '100%',
                height: '150px',
                padding: '10px',
                borderRadius: '5px',
                border: 'none',
                fontSize: '17px',
                backgroundColor: '#f8f9fa',
                textAlign: 'center'
              }}
            />
          </div>

          {currentNotices.length > 0 ? (
            currentNotices.map((notice, index) => (
              <div key={notice.id} className="list-item" onClick={() => handleClick(notice.id)}>
                <div style={{ display: 'flex' }}>
                  <h4 className="list-title" style={{ padding: '0 4rem 0 2rem' }}>{filteredNotices.length - (indexOfFirstNotice + index)}</h4>
                  <h4 className="list-title">{notice.title}</h4>
                </div>
                <h4 className="list-title">{notice.created_at.slice(0, 10)}</h4>
              </div>
            ))
          ) : (
            <p style={{ textAlign: 'center', padding: '20px' }}>검색 결과가 없습니다.</p>
          )}

        </div>

        <div className="pagination" style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
          {pageNumbers.map(number => (
            <button
              key={number}
              onClick={() => paginate(number)}
              style={{
                margin: '0 5px',
                padding: '8px 16px',
                border: `1px solid ${currentPage === number ? '#228be6' : '#ccc'}`,
                borderRadius: '4px',
                backgroundColor: currentPage === number ? '#228be6' : '#fff',
                color: currentPage === number ? '#fff' : '#333',
                cursor: 'pointer',
              }}
            >
              {number}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Notice;
