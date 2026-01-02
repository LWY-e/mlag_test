import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

interface Qna {
    id: number;
    title: string;
    content: string;
    author: string;
    created_at: string;
    answer: string;
    answer_at: string;
}

const QnaDetail = () => {
    const [qna, setQna] = useState<Qna | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        const fetchQna = async () => {
            if (!id) return;

            setIsLoading(true);
            try {
                const response = await axios.get(`/qna/${id}`);
                setQna(response.data);
                setError('');
            } catch (err) {
                setError('Q&A 내용을 불러오는데 실패했습니다.');
                setQna(null);
            } finally {
                setIsLoading(false);
            }
        };

        fetchQna();
    }, [id]);

    const handleDelete = async () => {
        const password = window.prompt('비밀번호 4자리를 입력해주세요.');

        if (password === null) return; // 취소 클릭 시

        if (password.length !== 4) {
            alert('비밀번호 4자리를 정확히 입력해주세요.');
            return;
        }

        try {
            await axios.post(`/qna/delete/${id}`, { password });
            alert('질문이 삭제되었습니다.');
            navigate('/product', { state: { activeTab: 'qa', scrollToQa: true } });
        } catch (err: any) {
            console.error('삭제 실패:', err);
            if (err.response && err.response.status === 401) {
                alert('비밀번호가 일치하지 않습니다.');
            } else {
                alert('질문 삭제에 실패했습니다.');
            }
        }
    };

    if (!id) {
        return (
            <div className="admin-container">
                <div className="content_box">
                    <p style={{ color: '#fa5252' }}>잘못된 접근입니다.</p>
                    <button
                        className="admin-button"
                        onClick={() => navigate('/product', { state: { activeTab: 'qa', scrollToQa: true } })}
                    >
                        목록으로
                    </button>
                </div>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="admin-container">
                <div className="content_box">
                    <div className="detail-header">
                        <div className="skeleton-loader" style={{ height: '2rem', width: '70%', marginBottom: '1rem' }} />
                        <div className="skeleton-loader" style={{ height: '1rem', width: '30%' }} />
                    </div>
                    <div className="detail-content">
                        <div className="skeleton-loader" style={{ height: '1.5rem', marginBottom: '1rem' }} />
                        <div className="skeleton-loader" style={{ height: '1.5rem', marginBottom: '1rem' }} />
                        <div className="skeleton-loader" style={{ height: '1.5rem', marginBottom: '1rem' }} />
                        <div className="skeleton-loader" style={{ height: '1.5rem', width: '80%' }} />
                    </div>
                </div>
            </div>
        );
    }

    if (!qna) {
        return (
            <div className="admin-container">
                <div className="content_box">
                    <p style={{ color: '#fa5252' }}>{error || 'Q&A를 찾을 수 없습니다.'}</p>
                    <button
                        className="admin-button"
                        onClick={() => navigate('/product', { state: { activeTab: 'qa', scrollToQa: true } })}
                    >
                        목록으로
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="admin-container">
            <div className="content_box">
                <div className="detail-header">
                    <h1 className="detail-title">{qna.title}</h1>
                    <p className="detail-date">
                        {qna.author} | {new Date(qna.created_at).toLocaleDateString()}
                    </p>
                </div>

                <div className="detail-content">
                    <div dangerouslySetInnerHTML={{ __html: qna.content }} />
                </div>

                {qna.answer != null ? (
                    <div>
                        <div className="detail-header" style={{ paddingTop: '100px' }}>
                            <h3 className="detail-title">답변</h3>
                            <p className="detail-date">
                                {new Date(qna.answer_at).toLocaleDateString()}
                            </p>
                        </div>
                        <div className="detail-content">
                            <div dangerouslySetInnerHTML={{ __html: qna.answer }} />
                        </div>
                    </div>
                ) :
                    <div style={{ paddingTop: '100px' }}>
                        <p>답변 준비 중입니다.</p>
                    </div>
                }

                <div style={{ marginTop: '2rem', display: 'flex', gap: '10px' }}>
                    <button
                        className="admin-button"
                        onClick={() => navigate('/product', { state: { activeTab: 'qa', scrollToQa: true } })}
                    >
                        목록으로
                    </button>
                    <button
                        className="admin-button delete"
                        onClick={handleDelete}
                    >
                        삭제하기
                    </button>
                </div>
            </div>
        </div>
    );
};

export default QnaDetail;
