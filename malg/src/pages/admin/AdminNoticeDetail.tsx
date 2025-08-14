import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const AdminNoticeDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [createdAt, setCreatedAt] = useState('');
    const [image_path, setImagePath] = useState('');
    const [image, setImage] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string>('');

    useEffect(() => {
        axios
            .get(`/notice/${id}`)
            .then((res) => {
                setTitle(res.data.title);
                setContent(res.data.content.replace(/<br\s*\/?>/g, '\n'));
                setCreatedAt(res.data.created_at);
                setImagePath(res.data.image_path)
            })
            .catch((err) => {
                console.error('공지사항 불러오기 실패:', err);
                alert('공지사항을 불러오는 중 오류가 발생했습니다.');
            });
    }, [id]);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            }
            reader.readAsDataURL(file);
        }
    };

    const handleSave = async () => {
        let new_image_path = image_path;
        if (image) {
            const formData = new FormData();
            formData.append('image', image);

            try {
                const res = await axios.post('/notice/upload', formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                });
                new_image_path = res.data.filePath;
            } catch (error) {
                console.error('이미지 업로드 실패:', error);
                alert('이미지 업로드 중 오류가 발생했습니다.');
                return;
            }
        }

        const updatedContent = content.replace(/\n/g, '<br>');

        axios
            .put(`/notice/update/${id}`, {
                title,
                content: updatedContent,
                image_path: new_image_path,
            })
            .then(() => {
                alert('수정이 완료되었습니다.');
                navigate('/admin/notice');
            })
            .catch((err) => {
                console.error('공지사항 수정 실패:', err);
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
                <p>{createdAt?.slice(0, 10)}</p>
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={15}
                    style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}
                />
                <div className="form-group">
                    <input
                        type="file"
                        onChange={handleImageChange}
                    />
                </div>
                <div className="detail-content">
                    {imagePreview ? (
                        <img src={imagePreview} alt="Preview" style={{ maxWidth: '100%' }} />
                    ) : (
                        image_path && <img src={image_path} alt={'Image'} style={{ maxWidth: '100%' }} />
                    )}
                </div>

                <button onClick={handleSave} style={{ marginTop: '1rem' }}>
                    수정 저장
                </button>
            </div>
        </section>
    );
};

export default AdminNoticeDetail;
