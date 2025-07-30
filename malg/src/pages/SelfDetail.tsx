import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

interface SelfDetail {
    id: number;
    title: string;
    content: string;
    category: string;
}

const SelfDetail = () => {
    const [self, setSelf] = useState<SelfDetail | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { id } = useParams();

    const getYouTubeEmbedUrl = (url: string) => {
        const regExp = /^(?:https?:\/\/(?:www\.)?youtube\.com\/(?:embed\/|watch\?v=|v\/)|https?:\/\/youtu\.be\/)([\w-]{11})(?:\S+)?$/;
        const match = url.match(regExp);
        return match ? `https://www.youtube.com/embed/${match[1]}` : null;
    };

    useEffect(() => {
        const fetchSelf = async () => {
            if (!id) return;
            
            setIsLoading(true);
            try {
                const response = await axios.get(`/self/${id}`);
                setSelf(response.data);
                setError('');
            } catch (err) {
                setError('관리팁을 불러오는데 실패했습니다.');
                setSelf(null);
            } finally {
                setIsLoading(false);
            }
        };

        fetchSelf();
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

    if (!self) {
        return (
            <div className="admin-container">
                <div className="content_box">
                    <p style={{ color: '#fa5252' }}>{error || '관리팁을 찾을 수 없습니다.'}</p>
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

    const youtubeEmbedUrl = getYouTubeEmbedUrl(self.content);

    return (
        <div className="admin-container">
            <div className="content_box">
                <div className="detail-header">
                    <h1 className="detail-title">{self.title}</h1>
                    <p className="detail-category">카테고리: {self.category}</p>
                </div>

                <div className="detail-content">
                    {youtubeEmbedUrl ? (
                        <iframe
                            width="100%"
                            height="600px"
                            src={youtubeEmbedUrl}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            title="YouTube video player"
                        ></iframe>
                    ) : (
                        <div dangerouslySetInnerHTML={{ __html: self.content }} />
                    )}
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

export default SelfDetail;
