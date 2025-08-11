import { useEffect, useState } from 'react';
import axios from 'axios';
import '../../css/faq.css';
import { Link, useNavigate } from 'react-router-dom';

interface QnaItem {
    id: number;
    title: string;
    autuhor: string;
    created_at: string;
}


const AdminQna = () => {
    const [qna, setQna] = useState<QnaItem[]>([]);
    const navigate = useNavigate();


    const handleDelete = async (id: number) => {
        if (!window.confirm('정말 삭제하시겠습니까?')) return;

        try {
            await axios.delete(`/qna/delete/${id}`);
            setQna((prev) => Array.isArray(prev) ? prev.filter((n) => n.id !== id) : []);
        } catch (error) {
            console.error('Q&A 삭제 실패:', error);
            alert('삭제 중 오류가 발생했습니다.');
        }
    };

    useEffect(() => {
        axios
            .get('/qna/list')
            .then((res) => {
                if (Array.isArray(res.data)) {
                    setQna(res.data);
                } else {
                    console.error('API 응답이 배열이 아닙니다:', res.data);
                    setQna([]); // 배열이 아니면 빈 배열로 설정하여 오류 방지
                }
            })
            .catch((err) => console.error('Q&A 로드 실패:', err));
    }, []);

    const handleClick = (id: number) => {
        navigate(`/admin/qna/${id}`);
    };

    return (
        <section>
            <div className="container">
                <div className="admin-header">
                    <h1 className="admin-title">Q&A 관리</h1>
                    <Link to='/admin/qna/write'>
                        <button className="admin-button">Q&A 추가하기</button>
                    </Link>
                </div>

                {qna.map((qna) => (
                    <div key={qna.id} className="item-delete" onClick={() => handleClick(qna.id)}>
                        <div className="list-item">
                            <h4 className="list-title">{qna.title}</h4>
                            <button
                                className="delete-btn"
                                onClick={(e) => {
                                    e.stopPropagation(); // 클릭 이벤트 버블링 방지
                                    handleDelete(qna.id);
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

export default AdminQna;
