import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const AdminQnaDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [author, setAuthor] = useState('');
    const [createdAt, setCreatedAt] = useState('');
    const [answer, setAnswer] = useState('');
    const [answerAt, setAnswerAt] = useState('');

    useEffect(() => {
        axios
            .get(`/qna/${id}`)
            .then((res) => {
                setTitle(res.data.title);
                setContent(res.data.content.replace(/<br\s*\/?>/g, '\n'));
                setAuthor(res.data.author);
                setCreatedAt(res.data.created_at);
                setAnswer(res.data.answer);
                setAnswerAt(res.data.answer_at);
            })
            .catch((err) => {
                console.error('Q&A 불러오기 실패:', err);
                alert('Q&A을 불러오는 중 오류가 발생했습니다.');
            });
    }, [id]);

    const handleSave = () => {
        const updatedAnswer = answer.replace(/\n/g, '<br>');

        axios
            .put(`/qna/update/${id}`, {
                answer: updatedAnswer,
            })
            .then(() => {
                alert('수정이 완료되었습니다.');
                navigate('/admin/qna');
            })
            .catch((err) => {
                console.error('Q&A 수정 실패:', err);
                alert('수정 중 오류가 발생했습니다.');
            });
    };

    return (
        <section>
            <div className="container">
                <h2 style={{ margin: '2rem 0 0 0' }}>{title}</h2>
                <p>{author}</p>
                <p>{createdAt?.slice(0, 10)}</p>
                <p>{content}</p>
                <textarea
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    rows={10}
                    style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}
                />
                <p>{answerAt}</p>
                <button onClick={handleSave} style={{ marginTop: '1rem' }}>
                    수정 저장
                </button>
            </div>
        </section>
    );
};

export default AdminQnaDetail;
