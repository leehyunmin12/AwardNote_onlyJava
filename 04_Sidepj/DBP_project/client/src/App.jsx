import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import PostList from './pages/PostList';
import PostDetail from './pages/PostDetail';
import PostCreate from './pages/PostCreate';
import MyApplications from './pages/MyApplications';
import PostApplications from './pages/PostApplications';

function App() {
  return (
    <Routes>
      <Route path="/" element={<PostList />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/posts/:id" element={<PostDetail />} />
      <Route path="/posts/new" element={<PostCreate />} />
      <Route path="/my-applications" element={<MyApplications />} />
      <Route path="/posts/:id/applications" element={<PostApplications />} />
    </Routes>
  );
}

export default App;