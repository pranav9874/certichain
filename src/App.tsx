import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Sidebar from './components/Sidebar';
import Layout from './components/Layout';
import Home from './pages/Home';
import InstituteDashboard from './pages/InstituteDashboard';
import StudentDashboard from './pages/StudentDashboard';
import Verify from './pages/Verify';

export default function App() {
  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/institute" element={<InstituteDashboard />} />
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/verify" element={<Verify />} />
        </Routes>
      </Layout>
      <Toaster 
        position="bottom-right"
        toastOptions={{
          className: 'rounded-xl font-medium text-xs',
          duration: 4000,
          style: {
            padding: '12px 16px',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            border: '1px solid #D0D5DD'
          }
        }}
      />
    </>
  );
}
