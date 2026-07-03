import { useState, type FormEvent } from 'react';
import useAuth from '../../hooks/useAuth';
import type { Comment } from '../../types/models';

interface CommentListProps {
  comments: Comment[];
  onSubmit: (content: string) => void;
  onDelete: (commentId: number) => void;
}

// Free-form comment thread beneath a movie's reviews.
const CommentList = ({ comments, onSubmit, onDelete }: CommentListProps) => {
  const { isAuthenticated, user } = useAuth();
  const [content, setContent] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!content.trim()) return;
    onSubmit(content.trim());
    setContent('');
  };

  return (
    <div>
      <h5 className="mb-3">Bình luận</h5>
      {isAuthenticated && (
        <form onSubmit={handleSubmit} className="d-flex gap-2 mb-3">
          <input
            className="form-control"
            placeholder="Viết bình luận..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button className="btn btn-primary" type="submit">Gửi</button>
        </form>
      )}
      {comments.map((comment) => (
        <div key={comment.id} className="border-bottom py-2 d-flex justify-content-between align-items-start">
          <div>
            <strong>{comment.User?.fullname}</strong>
            <p className="mb-0">{comment.content}</p>
          </div>
          {user?.id === comment.user_id && (
            <button
              className="btn btn-sm btn-link text-danger p-0 ms-2"
              onClick={() => onDelete(comment.id)}
              title="Xóa bình luận"
            >
              <i className="bi bi-trash" />
            </button>
          )}
        </div>
      ))}
      {comments.length === 0 && <p className="text-muted">Chưa có bình luận nào.</p>}
    </div>
  );
};

export default CommentList;
