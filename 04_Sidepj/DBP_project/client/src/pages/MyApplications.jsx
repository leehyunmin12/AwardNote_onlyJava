import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, Card, CardContent, Chip, CircularProgress,
} from '@mui/material';
import Navbar from '../components/Navbar';
import api from '../api/axios';

const STATUS = {
  PENDING:  { label: '검토중', color: 'default' },
  HOLD:     { label: '보류',   color: 'warning' },
  ACCEPTED: { label: '합격',   color: 'primary' },
  REJECTED: { label: '거부',   color: 'error' },
};

function MyApplications() {
  const navigate = useNavigate();
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/applications/mine')
      .then((res) => setApps(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Typography variant="h5" fontWeight={500} mb={3}>내 지원 현황</Typography>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <CircularProgress />
          </Box>
        ) : apps.length === 0 ? (
          <Typography color="text.secondary">아직 지원한 공고가 없어요.</Typography>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {apps.map((app) => (
              <Card
                key={app.id} variant="outlined"
                sx={{ cursor: 'pointer', '&:hover': { borderColor: 'primary.main' } }}
                onClick={() => navigate(`/posts/${app.post_id}`)}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Typography variant="h6" fontWeight={500}>{app.title}</Typography>
                    <Chip
                      label={STATUS[app.status]?.label}
                      color={STATUS[app.status]?.color}
                      size="small"
                    />
                  </Box>
                  <Typography variant="caption" color="text.secondary">
                    {app.author} · 마감 ~{app.deadline?.slice(0, 10)}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}
      </Container>
    </>
  );
}

export default MyApplications;