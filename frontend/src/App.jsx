import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import Home from './pages/Home';
import ServicesPage from './pages/ServicesPage';
import InternshipsPage from './pages/InternshipsPage';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';
import FinalYearProjectPage from './pages/FinalYearProjectPage';
import ManforcePage from './pages/ManforcePage';
import MousCollabsPage from './pages/MousCollabsPage';
import InternshipDetailsPage from './pages/InternshipDetailsPage';
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './layout/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/final-year-project" element={<FinalYearProjectPage />} />
          <Route path="services/manforce" element={<ManforcePage />} />
          <Route path="internships" element={<InternshipsPage />} />
          <Route path="internships/:domain" element={<InternshipDetailsPage />} />
          <Route path="careers" element={<CareersPage />} />
          <Route path="mous-and-collabs" element={<MousCollabsPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>
        
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
