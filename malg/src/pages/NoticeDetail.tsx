import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import SEO from '../components/SEO';

interface Notice {
    id: number;
    title: string;
    content: string;
    created_at: string;
    image_path: string;
}

const NoticeDetail = () => {
    const [notice, setNotice] = useState<Notice | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        const fetchNotice = async () => {
            if (!id) return;

            setIsLoading(true);
            try {
                const response = await axios.get(`/notice/${id}`);
                setNotice(response.data);
                setError('');
            } catch (err) {
                setError('공지사항을 불러오는데 실패했습니다.');
                setNotice(null);
            } finally {
                setIsLoading(false);
            }
        };

        fetchNotice();
    }, [id]);

    if (!id) {
        return (
            <div className="admin-container">
                <div className="content_box">
                    <p style={{ color: '#fa5252' }}>잘못된 접근입니다.</p>
                    <button
                        className="admin-button"
                        onClick={() => navigate(-1)}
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

    if (!notice) {
        return (
            <div className="admin-container">
                <div className="content_box">
                    <p style={{ color: '#fa5252' }}>{error || '공지사항을 찾을 수 없습니다.'}</p>
                    <button
                        className="admin-button"
                        onClick={() => navigate(-1)}
                    >
                        목록으로
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="admin-container">
            <SEO
                title={`${notice.title} - 공지사항`}
                description={`맑지(MALG)의 공지사항: ${notice.title}. 자세한 내용을 확인해보세요.`}
                ogImage={notice.image_path} canonicalUrl={`http://eco-malg.kr/notice/${id}`}            />
            <div className="content_box">
                <div className="detail-header">
                    <h1 className="detail-title">{notice.title}</h1>
                    <p className="detail-date">
                        {new Date(notice.created_at).toLocaleDateString()}
                    </p>
                </div>

                <div className="detail-content">
                    <div dangerouslySetInnerHTML={{ __html: notice.content }} />
                    {notice.image_path && <img src={notice.image_path} alt={notice.title} style={{ maxWidth: '100%' }} loading="lazy" />}
                </div>

                <div style={{ marginTop: '2rem' }}>
                    <button
                        className="admin-button"
                        onClick={() => navigate(-1)}
                    >
                        목록으로
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NoticeDetail;
