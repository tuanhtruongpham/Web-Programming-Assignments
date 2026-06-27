import { Navigate, Route, Routes } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Assignment1 from './pages/Assignment1.jsx';
import Assignment2 from './pages/Assignment2.jsx';
import Assignment3 from './pages/Assignment3.jsx';
import Assignment4 from './pages/Assignment4.jsx';

function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="assignment-1" element={<Assignment1 />} />
        <Route path="assignment-2" element={<Assignment2 />} />
        <Route path="assignment-3" element={<Assignment3 />} />
        <Route path="assignment-4" element={<Assignment4 />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
