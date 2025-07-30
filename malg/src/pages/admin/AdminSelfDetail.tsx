import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const AdminSelfDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    useEffect(() => {
        axios
            .get(`/self/${id}`)
            .then((res) => {
                setTitle(res.data.title);
                setContent(res.data.content.replace(/<br\s*\/?>/g, '\n'));
            })
            .catch((err) => {
                console.error('관리팁 불러오기 실패:', err);
                alert('관리팁을 불러오는 중 오류가 발생했습니다.');
            });
    }, [id]);

    const handleSave = () => {
        const updatedContent = content.replace(/\n/g, '<br>');

        axios
            .put(`/self/update/${id}`, {
                title,
                content: updatedContent,
            })
            .then(() => {
                alert('수정이 완료되었습니다.');
                navigate('/admin/self');
            })
            .catch((err) => {
                console.error('관리팁 수정 실패:', err);
                alert('수정 중 오류가 발생했습니다.');
            });
    };

    return (
        <section>
            <div className="container">
                <h2 style={{ margin: '2rem 0 0 0' }}>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        style={{ width: '100%', fontSize: '1.5rem', padding: '0.5rem' }}
                    />
                </h2>
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={15}
                    style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}
                />
                <button onClick={handleSave} style={{ marginTop: '1rem' }}>
                    수정 저장
                </button>
            </div>
        </section>
    );
};

export default AdminSelfDetail;
