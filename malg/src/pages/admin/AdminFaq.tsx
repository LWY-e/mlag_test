import { useEffect, useState } from 'react';
import axios from 'axios';
import AdminFaqItem from '../../components/AdminFaqItem';
import '../../css/faq.css';
import { Link } from 'react-router-dom';

const categories = ['제품', '주문/결제', '배송', '취소', '반품/교환', 'A/S', '기타'];

type Faq = {
    id: number;
    question: string;
    answer: string;
    category: string;
};

const AdminFaq = () => {
    const [selectedCategory, setSelectedCategory] = useState('제품');
    const [faqs, setFaqs] = useState<Faq[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchFaqs = async () => {
        try {
            const response = await axios.get('/faq/list');
            setFaqs(response.data);
            setError('');
        } catch (err) {
            console.error('FAQ 로드 실패:', err);
            setError('FAQ를 불러오는데 실패했습니다.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchFaqs();
    }, []);

    const handleDelete = (deletedId: number) => {
        // 삭제된 FAQ를 목록에서 제거
        setFaqs(prevFaqs => Array.isArray(prevFaqs) ? prevFaqs.filter(faq => faq.id !== deletedId) : []);
    };

    const filteredFaqs = Array.isArray(faqs) ? faqs.filter((faq) => faq.category === selectedCategory) : [];

    if (isLoading) {
        return (
            <section>
                <div className="container">
                    <p>로딩 중...</p>
                </div>
            </section>
        );
    }

    return (
        <section>
            <div className="container">
                <div className="admin-header">
                    <h1 className="admin-title">FAQ 관리</h1>
                    <Link to='/admin/faq/write'>
                        <button className="admin-button">FAQ 추가하기</button>
                    </Link>
                </div>

                {error && <p style={{ color: '#fa5252' }}>{error}</p>}

                <div className="faq-tabs">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={`faq-tab ${cat === selectedCategory ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="faq-list">
                    {filteredFaqs.length === 0 ? (
                        <div style={{
                            textAlign: 'center',
                            padding: '3rem',
                            color: '#868e96',
                            fontSize: '1.1rem'
                        }}>
                            {selectedCategory} 카테고리에 FAQ가 없습니다.
                        </div>
                    ) : (
                        filteredFaqs.map((item) => (
                            <div key={item.id} className="faq-item-wrapper">
                                <div className="faq-content">
                                    <AdminFaqItem
                                        id={item.id}
                                        question={item.question}
                                        answer={item.answer}
                                        category={item.category}
                                        onUpdate={fetchFaqs}
                                        onDelete={handleDelete}
                                    />
                                </div>
                                <div className="faq-buttons">
                                    
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </section>
    );
};

export default AdminFaq;
