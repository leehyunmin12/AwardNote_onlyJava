import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, TextField, Button,
  MenuItem, IconButton, Chip, Divider, Alert,
} from '@mui/material';
import { Add, Delete } from '@mui/icons-material';
import Navbar from '../components/Navbar';
import api from '../api/axios';

const FIELDS = [
  { value: 'BACKEND', label: '백엔드' },
  { value: 'FRONTEND', label: '프론트' },
  { value: 'DESIGN', label: '디자인' },
];

function PostCreate() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [error, setError] = useState('');

  // 포지션: [{ position_name, position_count }]
  const [positions, setPositions] = useState([
    { position_name: 'BACKEND', position_count: 1 },
  ]);

  // 권장 스택
  const [allStacks, setAllStacks] = useState({});   // 카테고리별 스택 목록
  const [selectedStacks, setSelectedStacks] = useState([]);  // 선택된 stack id 배열

  useEffect(() => {
    api.get('/stacks')
      .then((res) => setAllStacks(res.data))
      .catch((err) => console.error(err));
  }, []);

  // 포지션 추가/삭제/변경
  const addPosition = () =>
    setPositions([...positions, { position_name: 'BACKEND', position_count: 1 }]);

  const removePosition = (idx) =>
    setPositions(positions.filter((_, i) => i !== idx));

  const updatePosition = (idx, key, value) => {
    const next = [...positions];
    next[idx][key] = value;
    setPositions(next);
  };

  // 스택 토글
  const toggleStack = (stackId) => {
    setSelectedStacks((prev) =>
      prev.includes(stackId)
        ? prev.filter((id) => id !== stackId)
        : [...prev, stackId]
    );
  };

  const handleSubmit = async () => {
    setError('');
    if (!title.trim() || !description.trim() || !deadline) {
      setError('제목, 설명, 마감일은 필수예요');
      return;
    }
    try {
      const res = await api.post('/posts', {
        title, description, deadline,
        stackIds: selectedStacks,
        positions,
      });
      alert('모집글 작성 완료!');
      navigate(`/posts/${res.data.postId}`);
    } catch (err) {
      setError(err.response?.data?.message || '작성에 실패했어요');
    }
  };

  return (
    <>
      <Navbar />
      <Container maxWidth="md" sx={{ mt: 4, mb: 6 }}>
        <Typography variant="h5" fontWeight={500} mb={3}>모집글 작성</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <TextField
          fullWidth label="제목" value={title}
          onChange={(e) => setTitle(e.target.value)} margin="normal"
        />
        <TextField
          fullWidth label="프로젝트 설명" value={description}
          onChange={(e) => setDescription(e.target.value)}
          margin="normal" multiline rows={6}
        />
        <TextField
          label="마감일" type="date" value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          margin="normal" InputLabelProps={{ shrink: true }}
        />

        <Divider sx={{ my: 3 }} />

        {/* 포지션 동적 입력 */}
        <Typography variant="h6" fontWeight={500} mb={5}>모집 포지션</Typography>
        {positions.map((pos, idx) => (
          <Box key={idx} sx={{ display: 'flex', gap: 1, mb: 2, alignItems: 'center' }}>
            <TextField
              select label="분야" value={pos.position_name}
              onChange={(e) => updatePosition(idx, 'position_name', e.target.value)}
              sx={{ minWidth: 120 }}
            >
              {FIELDS.map((f) => (
                <MenuItem key={f.value} value={f.value}>{f.label}</MenuItem>
              ))}
            </TextField>
            <TextField
              label="인원" type="number" value={pos.position_count}
              onChange={(e) => updatePosition(idx, 'position_count', Number(e.target.value))}
              sx={{ width: 100 }}
              InputProps={{ inputProps: { min: 1 } }}
            />
            {positions.length > 1 && (
              <IconButton onClick={() => removePosition(idx)} color="error">
                <Delete />
              </IconButton>
            )}
          </Box>
        ))}
        <Button startIcon={<Add />} onClick={addPosition}>포지션 추가</Button>

        <Divider sx={{ my: 3 }} />

        {/* 권장 스택 선택 */}
        <Typography variant="h6" fontWeight={500} mb={2}>권장 스택</Typography>
        {Object.entries(allStacks).map(([category, stacks]) => (
          <Box key={category} sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary" mb={1}>
              {FIELDS.find((f) => f.value === category)?.label || category}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {stacks.map((stack) => (
                <Chip
                  key={stack.id}
                  label={stack.stack_name}
                  onClick={() => toggleStack(stack.id)}
                  color={selectedStacks.includes(stack.id) ? 'primary' : 'default'}
                  variant={selectedStacks.includes(stack.id) ? 'filled' : 'outlined'}
                />
              ))}
            </Box>
          </Box>
        ))}

        <Divider sx={{ my: 3 }} />

        <Button variant="contained" size="large" onClick={handleSubmit}>
          작성 완료
        </Button>
      </Container>
    </>
  );
}

export default PostCreate;