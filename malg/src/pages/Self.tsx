import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // 라우팅을 위한 훅
import axios from 'axios';
import Sidebar from '../components/Sidebar'; // Import Sidebar
import '../css/self.css'
import '../css/support-layout.css';

const categories = ['사용관리팁', '문제해결팁'];

interface Self {
    id: number;
    title: string;
    content: string;
    category: string;
}

const getYouTubeThumbnail = (url: string) => {
    const regExp = /^(?:https?:\/\/(?:www\.)?youtube\.com\/(?:embed\/|watch\?v=|v\/)|https?:\/\/youtu\.be\/)([\w-]{11})(?:\S+)?$/;
    const match = url.match(regExp);
    return match ? `https://img.youtube.com/vi/${match[1]}/mqdefault.jpg` : null;
};

const Self = () => {

    const [selectedCategory, setSelectedCategory] = useState('사용관리팁');
    const [self, setSelf] = useState<Self[]>([]);
    const [searchTerm, setSearchTerm] = useState(''); // 검색어 상태 추가
    const navigate = useNavigate();

    useEffect(() => {
        axios
            .get('/self/list')
            .then((res) => setSelf(res.data))
            .catch((err) => console.error('FAQ 로드 실패:', err));
    }, []);

    const handleClick = (id: number) => {
        navigate(`/self/${id}`);
    };

    // 검색어와 카테고리에 따라 관리팁 필터링
    const filteredSelf = Array.isArray(self) ? self.filter((item) =>
        item.category === selectedCategory &&
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
    ) : [];

    return (
        <section>
            <div className="support-container">
                <Sidebar />
                <div className='container self'>
                    <div>
                        <h1 className="faq_h1">스스로 관리팁</h1>

                        <div className="faq-tabs">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    className={`faq-tab ${cat === selectedCategory ? 'active' : ''}`}
                                    onClick={() => {
                                        setSelectedCategory(cat);
                                        setSearchTerm(''); // 카테고리 변경 시 검색어 초기화
                                    }}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        <div style={{ marginBottom: '20px', width: '100%' }}>
                            <input
                                type="text"
                                className="self-search-input"
                                placeholder="검색어를 입력해 주세요."
                                value={searchTerm}
                                onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                }}
                            />
                        </div>

                        <div className='self'>
                            {filteredSelf.length > 0 ? (
                                filteredSelf.map((item) => {
                                    const thumbnailUrl = getYouTubeThumbnail(item.content);
                                    return (
                                        <div key={item.id} className="list-item" onClick={() => handleClick(item.id)}>
                                            {thumbnailUrl && (
                                                <img src={thumbnailUrl} alt="YouTube Thumbnail" loading="lazy" />
                                            )}
                                            <h5 className="list-title">{item.title}</h5>
                                        </div>
                                    );
                                })
                            ) : (
                                <p style={{ textAlign: 'center', width: '100%', padding: '20px' }}>
                                    {/*검색 결과가 없습니다.*/}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section >
    );
};

export default Self;
