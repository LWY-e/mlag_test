import { useEffect, useState } from 'react';
import axios from 'axios';
import '../../css/faq.css';
import { Link, useNavigate } from 'react-router-dom';

interface NoticeItem {
    id: number;
    title: string;
    created_at: string;
}


const AdminNotice = () => {
    const [notices, setNotices] = useState<NoticeItem[]>([]);
    const navigate = useNavigate();


    const handleDelete = async (id: number) => {
        if (!window.confirm('정말 삭제하시겠습니까?')) return;

        try {
            await axios.delete(`/notice/delete/${id}`);
            setNotices((prev) => Array.isArray(prev) ? prev.filter((n) => n.id !== id) : []);
        } catch (error) {
            console.error('공지사항 삭제 실패:', error);
            alert('삭제 중 오류가 발생했습니다.');
        }
    };

    useEffect(() => {
        axios
            .get('/notice/list')
            .then((res) => {
                if (Array.isArray(res.data)) {
                    setNotices(res.data);
                } else {
                    console.error('API 응답이 배열이 아닙니다:', res.data);
                    setNotices([]); // 배열이 아니면 빈 배열로 설정하여 오류 방지
                }
            })
            .catch((err) => console.error('공지사항 로드 실패:', err));
    }, []);

    const handleClick = (id: number) => {
        navigate(`/admin/notice/${id}`);
    };

    return (
        <section>
            <div className="container">
                <div className="admin-header">
                    <h1 className="admin-title">공지사항 관리</h1>
                    <Link to='/admin/notice/write'>
                        <button className="admin-button">공지사항 추가하기</button>
                    </Link>
                </div>

                {notices.map((notice) => (
                    <div key={notice.id} className="item-delete" onClick={() => handleClick(notice.id)}>
                        <div className="list-item">
                            <h4 className="list-title">{notice.title}</h4>
                            <button
                                className="delete-btn"
                                onClick={(e) => {
                                    e.stopPropagation(); // 클릭 이벤트 버블링 방지
                                    handleDelete(notice.id);
                                }}
                            >
                                ×
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default AdminNotice;
