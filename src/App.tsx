import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { SERVICES } from './data/services';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';
import ServicePage from './pages/ServicePage';
import BookServicePage from './pages/BookServicePage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/index.html" element={<HomePage />} />
        <Route path="/about.html" element={<AboutPage />} />
        <Route path="/serives.html" element={<ServicesPage />} />
        <Route path="/contact.html" element={<ContactPage />} />
        <Route path="/terms.html" element={<TermsPage />} />
        <Route path="/privacy.html" element={<PrivacyPage />} />
        <Route path="/book-service" element={<BookServicePage />} />
        <Route path="/book-service.html" element={<BookServicePage />} />
        {SERVICES.map((s) => (
          <Route key={s.id} path={s.path} element={<ServicePage key={s.id} service={s} />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
