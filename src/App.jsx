import { Toaster } from '@/components/ui/toaster';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import PostSublet from './pages/PostSublet';
import MySublets from './pages/MySublets';
import SettingsPage from './pages/SettingsPage';
import AuthRedirect from './pages/AuthRedirect';
import PageNotFound from './lib/PageNotFound';

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/post" element={<PostSublet />} />
          <Route path="/my-sublets" element={<MySublets />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/login" element={<AuthRedirect title="Login" />} />
          <Route path="/signup" element={<AuthRedirect title="Sign Up" />} />
          <Route path="*" element={<PageNotFound />} />
        </Route>
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;
