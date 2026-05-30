import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  Box, Container, Typography, Card, CardContent, Chip, Button,
  CircularProgress, Divider,
} from '@mui/material';
import Navbar from '../components/Navbar';
import api from '../api/axios';

const FIELD_LABEL = { BACKEND: '백엔드', FRONTEND: '프론트', DESIGN: '디자인' };
const STATUS = {
  PENDING:  { label: '검토중', color: 'default' },
  HOLD:     { label: '보류',   color: 'warning' },
  ACCEPTED: { label: '합격',   color: 'primary' },
  REJECTED: { label: '거부',   color: 'error' },
};

function PostApplications() {
  const { id } = useParams();
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadApps = () => {
    api.get(`/applications/post/${id}`)
      .then((res) => setApps(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadApps(); }, [id]);

  const changeStatus = async (applyId, status) => {
    try {
      await api.patch(`/applications/${applyId}/status`, { status });
      // 화면 즉시 갱신
      setApps((prev) =>
        prev.map((a) => (a.id === applyId ? { ...a, status } : a))
      );
    } catch (err) {
      alert(err.response?.data?.message || '상태 변경 실패');
    }
  };

  return (
    <>
      <Navbar />
      <Container maxWidth="md" sx={{ mt: 4, mb: 6 }}>
        <Typography variant="h5" fontWeight={500} mb={3}>지원서 관리</Typography>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <CircularProgress />
          </Box>
        ) : apps.length === 0 ? (
          <Typography color="text.secondary">아직 지원자가 없어요.</Typography>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {apps.map((app) => (
              <Card key={app.id} variant="outlined">
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <Typography variant="h6" fontWeight={500}>
                        {app.username}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {FIELD_LABEL[app.field]} · {app.email}
                      </Typography>
                    </Box>
                    <Chip
                      label={STATUS[app.status]?.label}
                      color={STATUS[app.status]?.color}
                      size="small"
                    />
                  </Box>

                  <Typography variant="body2" sx={{ mt: 2, whiteSpace: 'pre-wrap' }}>
                    {app.introduction}
                  </Typography>

                  <Divider sx={{ my: 2 }} />

                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                      size="small" variant="contained"
                      onClick={() => changeStatus(app.id, 'ACCEPTED')}
                    >
                      합격
                    </Button>
                    <Button
                      size="small" variant="outlined" color="warning"
                      onClick={() => changeStatus(app.id, 'HOLD')}
                    >
                      보류
                    </Button>
                    <Button
                      size="small" variant="outlined" color="error"
                      onClick={() => changeStatus(app.id, 'REJECTED')}
                    >
                      거부
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}
      </Container>
    </>
  );
}

export default PostApplications;