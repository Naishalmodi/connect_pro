import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ContactDirectory from './pages/ContactDirectory';
import ScanCard from './pages/ScanCard';
import ContactDetail from './pages/ContactDetail';
import ReviewSave from './pages/ReviewSave';
import ExecutiveSync from './pages/ExecutiveSync';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/scan" element={<ScanCard />} />
        <Route path="/directory" element={<ContactDirectory />} />
        <Route path="/contact/:id" element={<ContactDetail />} />
        <Route path="/sync" element={<ExecutiveSync />} />
        <Route path="/review" element={<ReviewSave />} />
      </Routes>
    </Router>
  );
}

export default App;
