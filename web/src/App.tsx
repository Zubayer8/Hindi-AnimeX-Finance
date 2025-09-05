import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/common/Layout';
import { lazy } from 'react';

// Lazy load the page components for better performance
const Home = lazy(() => import('./pages/Home'));
const Markets = lazy(() => import('./pages/Markets'));
const Tools = lazy(() => import('./pages/Tools'));
const Learn = lazy(() => import('./pages/Learn'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/Terms'));
const FinancialDisclaimer = lazy(() => import('./pages/FinancialDisclaimer'));
const HealthCheck = lazy(() => import('./pages/admin/HealthCheck'));

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/markets" element={<Markets />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/financial-disclaimer" element={<FinancialDisclaimer />} />
          <Route path="/admin/check" element={<HealthCheck />} />
          {/* Add a 404 Not Found route later */}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
