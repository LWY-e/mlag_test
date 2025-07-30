import { useState } from 'react';
import axios from 'axios';
import '../../css/Admin.css'; // css 따로 작성해줄 예정

const AdminSelfWrite = () => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [category, setCategory] = useState('');
    const categories = ['사용관리팁', '문제해결팁'];


    const handleSubmit = async (e: { preventDefault: () => void; }) => {
        e.preventDefault();

        if (!title.trim() || !content.trim() || !category.trim()) {
            alert('제목과 질문, 카테고리를 모두 입력해주세요.');
            return;
        }

        try {
            await axios.post('/self/create', {
                title,
                content,
                category
            });
            alert('관리팁이 등록되었습니다.');
            setTitle('');
            setContent('');
            setCategory('');
        } catch (error) {
            console.error('관리팁 등록 실패:', error);
            alert('등록 중 오류가 발생했습니다.');
        }
    };

    return (
        <div className="notice-write-container">
            <h2>관리팁 작성</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>제목</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>내용</label>
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows={10}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>카테고리</label>
                    <div className="category-buttons">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                className={`category-btn ${category === cat ? 'selected' : ''}`}
                                onClick={() => setCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
                <button type="submit" className="submit-btn">등록</button>
            </form>
        </div>
    );
};

export default AdminSelfWrite