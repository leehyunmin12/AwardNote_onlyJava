import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Box, Card, TextField, Button, Typography, Alert } from '@mui/material';
import api from '../api/axios';

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setError('');
    try {
      const res = await api.post('/auth/login', form);
      // 토큰과 유저 정보 저장
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || '로그인에 실패했어요');
    }
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8, px: 2 }}>
      <Card sx={{ p: 4, width: '100%', maxWidth: 420 }}>
        <Typography variant="h5" fontWeight={500} mb={3}>
          로그인
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <TextField
          fullWidth label="이메일" name="email" type="email"
          value={form.email} onChange={handleChange} margin="normal"
        />
        <TextField
          fullWidth label="비밀번호" name="password" type="password"
          value={form.password} onChange={handleChange} margin="normal"
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        />

        <Button
          fullWidth variant="contained" size="large"
          onClick={handleSubmit} sx={{ mt: 3 }}
        >
          로그인
        </Button>

        <Typography variant="body2" textAlign="center" mt={2}>
          계정이 없나요? <Link to="/register">회원가입</Link>
        </Typography>
      </Card>
    </Box>
  );
}

export default Login;