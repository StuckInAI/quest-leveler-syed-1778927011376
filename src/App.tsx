import { Route, Routes } from 'react-router-dom';
import { AppStateProvider } from '@/hooks/useAppState';
import Layout from '@/components/Layout';
import HomePage from '@/pages/HomePage';
import TasksPage from '@/pages/TasksPage';
import ShopPage from '@/pages/ShopPage';
import WardrobePage from '@/pages/WardrobePage';
import SettingsPage from '@/pages/SettingsPage';
import ToastStack from '@/components/ToastStack';

export default function App() {
  return (
    <AppStateProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/wardrobe" element={<WardrobePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Layout>
      <ToastStack />
    </AppStateProvider>
  );
}
