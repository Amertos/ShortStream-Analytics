import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Stats from './pages/Stats';
import Redirect from './pages/Redirect';
import BackendView from './pages/BackendView';
import Layout from './components/Layout';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/stats/:shortCode" element={<Stats />} />
          <Route path="/backend" element={<BackendView />} />
          <Route path="/:shortCode" element={<Redirect />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;