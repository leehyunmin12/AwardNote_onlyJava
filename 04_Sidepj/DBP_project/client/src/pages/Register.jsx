import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Box, Card, TextField, Button, Typography,
  ToggleButton, ToggleButtonGroup, Alert,
} from '@mui/material';
import api from '../api/axios';

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: '', email: '', studentNumber: '', password: '',
  });
  const [field, setField] = useState('BACKEND');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setError('');
    try {
      await api.post('/auth/register', { ...form, field });
      alert('회원가입 성공! 로그인해주세요.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || '회원가입에 실패했어요');
    }
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8, px: 2 }}>
      <Card sx={{ p: 4, width: '100%', maxWidth: 420 }}>
        <Typography variant="h5" fontWeight={500} mb={3}>
          회원가입
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <TextField
          fullWidth label="이름" name="username"
          value={form.username} onChange={handleChange} margin="normal"
        />
        <TextField
          fullWidth label="학번" name="studentNumber"
          value={form.studentNumber} onChange={handleChange} margin="normal"
        />
        <TextField
          fullWidth label="이메일" name="email" type="email"
          value={form.email} onChange={handleChange} margin="normal"
        />
        <TextField
          fullWidth label="비밀번호" name="password" type="password"
          value={form.password} onChange={handleChange} margin="normal"
        />

        <Typography variant="body2" color="text.secondary" mt={2} mb={1}>
          분야 선택
        </Typography>
        <ToggleButtonGroup
          value={field} exclusive
          onChange={(e, v) => v && setField(v)}
          fullWidth color="primary"
        >
          <ToggleButton value="BACKEND">백엔드</ToggleButton>
          <ToggleButton value="FRONTEND">프론트</ToggleButton>
          <ToggleButton value="DESIGN">디자인</ToggleButton>
        </ToggleButtonGroup>

        <Button
          fullWidth variant="contained" size="large"
          onClick={handleSubmit} sx={{ mt: 3 }}
        >
          가입하기
        </Button>

        <Typography variant="body2" textAlign="center" mt={2}>
          이미 계정이 있나요? <Link to="/login">로그인</Link>
        </Typography>
      </Card>
    </Box>
  );
}

export default Register;