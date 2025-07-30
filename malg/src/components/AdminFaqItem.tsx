import { useState } from 'react';
import axios from 'axios';

interface AdminFaqItemProps {
    id: number;
    question: string;
    answer: string;
    category: string;
    onUpdate: () => void;
    onDelete: (id: number) => void;
}

const AdminFaqItem = ({ id, question, answer, category, onUpdate, onDelete }: AdminFaqItemProps) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editedQuestion, setEditedQuestion] = useState(question);
    const [editedAnswer, setEditedAnswer] = useState(answer);
    const [isExpanded, setIsExpanded] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleEdit = async () => {
        if (isEditing) {
            // 수정 취소 시 원래 값으로 복원
            setEditedQuestion(question);
            setEditedAnswer(answer);
            setIsEditing(false);
            return;
        }
        setIsEditing(true);
    };

    const handleSave = async () => {
        try {
            await axios.put(`/faq/update/${id}`, {
                question: editedQuestion,
                answer: editedAnswer,
                category
            });
            onUpdate();
            setIsEditing(false);
        } catch (error) {
            console.error('FAQ 수정 실패:', error);
            alert('수정 중 오류가 발생했습니다.');
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('정말 삭제하시겠습니까?')) return;

        setIsDeleting(true);
        
        try {
            await axios.delete(`/faq/delete/${id}`);
            // 부모 컴포넌트에 삭제 완료를 알림
            onDelete(id);
        } catch (error) {
            console.error('FAQ 삭제 실패:', error);
            alert('삭제 중 오류가 발생했습니다.');
            setIsDeleting(false);
        }
    };

    return (
        <div 
            className={`faq-item ${isDeleting ? 'deleting' : ''}`}
            style={{
                opacity: isDeleting ? 0 : 1,
                transform: isDeleting ? 'translateX(-100%)' : 'translateX(0)',
                transition: 'all 0.3s ease',
                marginBottom: isDeleting ? 0 : '1rem'
            }}
        >
            <div className="faq-question" onClick={() => !isEditing && setIsExpanded(!isExpanded)}>
                {isEditing ? (
                    <input
                        type="text"
                        value={editedQuestion}
                        onChange={(e) => setEditedQuestion(e.target.value)}
                        className="admin-login-input"
                        style={{ width: '100%', marginBottom: '0.5rem' }}
                    />
                ) : (
                    <h3>{question}</h3>
                )}
            </div>

            {(isExpanded || isEditing) && (
                <div className="faq-answer">
                    {isEditing ? (
                        <textarea
                            value={editedAnswer}
                            onChange={(e) => setEditedAnswer(e.target.value)}
                            className="admin-login-input"
                            style={{
                                width: '100%',
                                minHeight: '100px',
                                resize: 'vertical'
                            }}
                        />
                    ) : (
                        <p>{answer}</p>
                    )}
                </div>
            )}

            <div className="faq-actions">
                {!isEditing ? (
                    <>
                        <button
                            className="admin-button"
                            onClick={handleEdit}
                            disabled={isDeleting}
                        >
                            수정
                        </button>
                        <button
                            className="admin-button delete"
                            onClick={handleDelete}
                            disabled={isDeleting}
                        >
                            {isDeleting ? '삭제 중...' : '삭제'}
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            className="admin-button"
                            onClick={handleSave}
                            disabled={isDeleting}
                        >
                            저장
                        </button>
                        <button
                            className="admin-button"
                            onClick={handleEdit}
                            style={{ marginLeft: '0.5rem' }}
                            disabled={isDeleting}
                        >
                            취소
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

export default AdminFaqItem;
