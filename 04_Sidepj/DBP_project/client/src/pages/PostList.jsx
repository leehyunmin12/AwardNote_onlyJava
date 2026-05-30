import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Card, CardContent, Typography, Chip, Container, CircularProgress,
} from '@mui/material';
import Navbar from '../components/Navbar';
import api from '../api/axios';

function PostList() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/posts')
      .then((res) => setPosts(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Typography variant="h5" fontWeight={500} mb={3}>
          모집 중인 프로젝트
        </Typography>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <CircularProgress />
          </Box>
        ) : posts.length === 0 ? (
          <Typography color="text.secondary">아직 모집글이 없어요.</Typography>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {posts.map((post) => (
              <Card
                key={post.id}
                sx={{ cursor: 'pointer', '&:hover': { borderColor: 'primary.main' } }}
                variant="outlined"
                onClick={() => navigate(`/posts/${post.id}`)}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Typography variant="h6" fontWeight={500}>
                      {post.title}
                    </Typography>
                    <Chip
                      label={post.status === 'OPEN' ? '모집중' : '마감'}
                      size="small"
                      color={post.status === 'OPEN' ? 'primary' : 'default'}
                    />
                  </Box>

                  <Typography
                    variant="body2" color="text.secondary"
                    sx={{
                      mt: 1, mb: 2,
                      overflow: 'hidden', textOverflow: 'ellipsis',
                      display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
                    }}
                  >
                    {post.description}
                  </Typography>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="caption" color="text.secondary">
                      {post.author} · {post.author_field}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      ~ {post.deadline?.slice(0, 10)}
                    </Typography>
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

export default PostList;