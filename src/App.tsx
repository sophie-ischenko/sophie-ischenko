import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import { Layout } from './components/Layout';
import Grounding from './pages/Grounding';


export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/entitaet" element={<Grounding />} />
        <Route path="/grounding" element={<Navigate to="/entitaet" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}