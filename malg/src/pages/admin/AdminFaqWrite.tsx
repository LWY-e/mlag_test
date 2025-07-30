import { useState } from 'react';
import axios from 'axios';
import '../../css/Admin.css'; // css 따로 작성해줄 예정

const AdminFaqWrite = () => {
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');
    const [category, setCategory] = useState('');
    const categories = ['제품', '주문/결제', '배송', '취소', '반품/교환', 'A/S', '기타'];


    const handleSubmit = async (e: { preventDefault: () => void; }) => {
        e.preventDefault();

        if (!question.trim() || !answer.trim() || !category.trim()) {
            alert('질문과 답변, 카테고리를 모두 입력해주세요.');
            return;
        }

        try {
            await axios.post('/faq/create', {
                question,
                answer,
                category
            });
            alert('faq가 등록되었습니다.');
            setQuestion('');
            setAnswer('');
            setCategory('');
        } catch (error) {
            console.error('faq 등록 실패:', error);
            alert('등록 중 오류가 발생했습니다.');
        }
    };

    return (
        <div className="notice-write-container">
            <h2>FAQ 작성</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>질문</label>
                    <input
                        type="text"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>답변</label>
                    <textarea
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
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

export default AdminFaqWrite;
