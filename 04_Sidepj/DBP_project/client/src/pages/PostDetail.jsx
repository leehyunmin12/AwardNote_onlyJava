import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, Chip, Button,
  Divider, CircularProgress, Dialog, DialogTitle, DialogContent,
  DialogActions, TextField, Alert,
} from '@mui/material';
import Navbar from '../components/Navbar';
import api from '../api/axios';

const FIELD_LABEL = { BACKEND: '백엔드', FRONTEND: '프론트', DESIGN: '디자인' };

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  // 지원 모달 상태
  const [open, setOpen] = useState(false);
  const [introduction, setIntroduction] = useState('');
  const [error, setError] = useState('');

  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const token = localStorage.getItem('token');

  useEffect(() => {
    api.get(`/posts/${id}`)
      .then((res) => setPost(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  const handleApply = async () => {
    setError('');
    try {
      await api.post('/applications', { postId: Number(id), introduction });
      alert('지원 완료!');
      setOpen(false);
      setIntroduction('');
    } catch (err) {
      setError(err.response?.data?.message || '지원에 실패했어요');
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
          <CircularProgress />
        </Box>
      </>
    );
  }

  if (!post) {
    return (
      <>
        <Navbar />
        <Container maxWidth="md" sx={{ mt: 4 }}>
          <Typography>게시글을 찾을 수 없어요.</Typography>
        </Container>
      </>
    );
  }

  const isAuthor = user?.id === post.author_id;
  const isClosed = post.status === 'CLOSED';

  return (
    <>
      <Navbar />
      <Container maxWidth="md" sx={{ mt: 4, mb: 6 }}>
        {/* 제목 + 상태 */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Typography variant="h4" fontWeight={500}>{post.title}</Typography>
          <Chip
            label={isClosed ? '마감' : '모집중'}
            color={isClosed ? 'default' : 'primary'}
          />
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          {post.author} · {FIELD_LABEL[post.author_field]} · 마감 ~{post.deadline?.slice(0, 10)}
        </Typography>

        <Divider sx={{ my: 3 }} />

        {/* 설명 */}
        <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', mb: 4 }}>
          {post.description}
        </Typography>

        {/* 모집 포지션 */}
        <Typography variant="h6" fontWeight={500} mb={1}>모집 포지션</Typography>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3 }}>
          {post.positions.map((pos) => (
            <Chip
              key={pos.id}
              label={`${FIELD_LABEL[pos.position_name]} ${pos.position_count}명`}
              color="primary" variant="filled"
              sx={{ bgcolor: 'primary.light', color: 'primary.dark' }}
            />
          ))}
        </Box>

        {/* 권장 스택 */}
        {post.stacks.length > 0 && (
          <>
            <Typography variant="h6" fontWeight={500} mb={1}>권장 스택</Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 4 }}>
              {post.stacks.map((stack) => (
                <Chip key={stack.id} label={stack.stack_name} variant="outlined" />
              ))}
            </Box>
          </>
        )}

        <Divider sx={{ my: 3 }} />

        {/* 액션 버튼 */}
        {!token ? (
          <Button variant="contained" onClick={() => navigate('/login')}>
            로그인하고 지원하기
          </Button>
        ) : isAuthor ? (
          <Button variant="contained" onClick={() => navigate(`/posts/${id}/applications`)}>
            지원서 관리
          </Button>
        ) : isClosed ? (
          <Button variant="contained" disabled>마감된 공고예요</Button>
        ) : (
          <Button variant="contained" size="large" onClick={() => setOpen(true)}>
            지원하기
          </Button>
        )}
      </Container>

      {/* 지원 모달 */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>{post.title}에 지원하기</DialogTitle>
        <DialogContent>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <TextField
            autoFocus fullWidth multiline rows={6}
            label="자기소개"
            placeholder="기술스택, 경험, 지원 동기 등을 자유롭게 작성해주세요."
            value={introduction}
            onChange={(e) => setIntroduction(e.target.value)}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpen(false)}>취소</Button>
          <Button variant="contained" onClick={handleApply} disabled={!introduction.trim()}>
            제출
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default PostDetail;