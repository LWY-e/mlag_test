import { useEffect, useState } from 'react';
import axios from 'axios';
import '../../css/faq.css';
import { Link, useNavigate } from 'react-router-dom';

const categories = ['사용관리팁', '문제해결팁'];

interface Self {
    id: number;
    title: string;
    content: string;
    category: string;
}

const AdminSelf = () => {
    const [selectedCategory, setSelectedCategory] = useState('사용관리팁');
    const [self, setSelf] = useState<Self[]>([]); // 타입 지정
    const navigate = useNavigate();

    const handleDelete = async (id: number) => {
        if (!window.confirm('정말 삭제하시겠습니까?')) return;

        try {
            await axios.delete(`/self/delete/${id}`);
            setSelf((prevSelf) => Array.isArray(prevSelf) ? prevSelf.filter((self) => self.id !== id) : []);
        } catch (error) {
            console.error('관리팁 삭제 실패:', error);
            alert('삭제 중 오류가 발생했습니다.');
        }
    };


    useEffect(() => {
        axios
            .get('/self/list')
            .then((res) => {
                console.log(res.data); // 여기 확인!
                setSelf(res.data);
            }).catch((err) => console.error('관리팁 로드 실패:', err));
    }, []);

    const handleClick = (id: number) => {
        navigate(`/admin/self/${id}`);
    };

    const filteredSelf = Array.isArray(self) ? self.filter((selfItem) => selfItem.category === selectedCategory) : [];

    return (
        <section>
            <div className="container">
                <div className="admin-header">
                    <h1 className="admin-title">관리팁 관리</h1>
                    <Link to='/admin/self/write'>
                        <button className="admin-button">관리팁 추가하기</button>
                    </Link>
                </div>

                <div className="faq-tabs">
                    {categories.map((cat) => (
                        <button key={cat} className={`faq-tab ${cat === selectedCategory ? 'active' : ''}`} onClick={() => setSelectedCategory(cat)}>
                            {cat}
                        </button>
                    ))}
                </div>

                {filteredSelf.map((item) => (
                    <div key={item.id} className="item-delete" onClick={() => handleClick(item.id)}>
                        <div className="list-item">
                            <h4 className="list-title">{item.title}</h4>
                            <button
                                className="delete-btn"
                                onClick={(e) => {
                                    e.stopPropagation(); // 클릭 이벤트 버블링 방지
                                    handleDelete(item.id);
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

export default AdminSelf