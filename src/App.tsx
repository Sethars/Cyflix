import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import DetailModal from './components/DetailModal';
import Toast from './components/Toast';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import ProfileSelectPage from './pages/ProfileSelectPage';
import BrowsePage from './pages/BrowsePage';
import MyListPage from './pages/MyListPage';
import WatchPage from './pages/WatchPage';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/profiles" element={<ProfileSelectPage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/my-list" element={<MyListPage />} />
          <Route path="/watch/:id" element={<WatchPage />} />
          <Route path="*" element={<LandingPage />} />
        </Routes>
        <DetailModal />
        <Toast />
      </AppProvider>
    </BrowserRouter>
  );
}
