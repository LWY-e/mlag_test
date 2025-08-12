import { useState } from 'react';
import axios from 'axios';
import '../../css/Admin.css'; // css 따로 작성해줄 예정

const AdminNoticeWrite = () => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [image, setImage] = useState<File | null>(null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setImage(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: { preventDefault: () => void; }) => {
        e.preventDefault();

        if (!title.trim() || !content.trim()) {
            alert('제목과 내용을 모두 입력해주세요.');
            return;
        }

        let image_path = '';
        if (image) {
            const formData = new FormData();
            formData.append('image', image);

            try {
                const res = await axios.post('/notice/upload', formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                });
                image_path = res.data.filePath;
            } catch (error) {
                console.error('이미지 업로드 실패:', error);
                alert('이미지 업로드 중 오류가 발생했습니다.');
                return;
            }
        }

        const contentToSave = content.replace(/\n/g, '<br>');

        try {
            await axios.post('/notice/create', {
                title,
                content: contentToSave, // 변환된 값
                image_path,
            });
            alert('공지사항이 등록되었습니다.');
            setTitle('');
            setContent('');
            setImage(null);
        } catch (error) {
            console.error('공지 등록 실패:', error);
            alert('등록 중 오류가 발생했습니다.');
        }
    };

    return (
        <div className="notice-write-container">
            <h2>공지사항 작성</h2>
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
                    <label>이미지</label>
                    <input
                        type="file"
                        onChange={handleImageChange}
                    />
                </div>
                <button type="submit" className="submit-btn">등록</button>
            </form>
        </div>
    );
};

export default AdminNoticeWrite;
