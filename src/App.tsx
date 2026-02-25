import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Cashback from './pages/Cashback';
import Gifts from './pages/Gifts';
import Platforms from './pages/Platforms';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import UserImport from './pages/users/UserImport';
import UserDetail from './pages/users/UserDetail';
import UserCreate from './pages/users/UserCreate';
import UserEdit from './pages/users/UserEdit';
import Tasks from './pages/Tasks/Tasks';
import TaskCreate from './pages/Tasks/TaskCreate';
import TaskDetail from './pages/Tasks/TaskDetail';
import TaskEdit from './pages/Tasks/TaskEdit';
import AdminProfile from './pages/Admin/AdminProfile';
import AdminManagement from './pages/Admin/AdminManagement';
import AdminSubmissions from './pages/Admin/AdminSubmissions';
import WithdrawRequests from './pages/WithdrawRequests';
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return user ? <>{children}</> : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <AuthProvider>

        <Routes>
          <Route path="/login" element={<Login />} />

          <Route path="/" element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/users" element={
            <ProtectedRoute>
              <Layout>
                <Users />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/users/:id" element={
            <ProtectedRoute>
              <Layout>
                <UserDetail />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/users/create" element={
            <ProtectedRoute>
              <Layout>
                <UserCreate />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/users/import" element={
            <ProtectedRoute>
              <Layout>
                <UserImport />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/users/:id/edit" element={
            <ProtectedRoute>
              <Layout>
                <UserEdit />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/cashback" element={
            <ProtectedRoute>
              <Layout>
                <Cashback />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/withdraw-requests" element={
            <ProtectedRoute>
              <Layout>
                <WithdrawRequests />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/gifts" element={
            <ProtectedRoute>
              <Layout>
                <Gifts />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/tasks" element={
            <ProtectedRoute>
              <Layout>
                <Tasks />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/tasks/create" element={
            <ProtectedRoute>
              <Layout>
                <TaskCreate />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/tasks/:id" element={
            <ProtectedRoute>
              <Layout>
                <TaskDetail />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/admin/submissions/:id" element={
            <ProtectedRoute>
              <Layout>
                <AdminSubmissions />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/tasks/:id/edit" element={
            <ProtectedRoute>
              <Layout>
                <TaskEdit />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/admin/profile" element={
            <ProtectedRoute>
              <Layout>
                <AdminProfile />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/admin/manager" element={
            <ProtectedRoute>
              <Layout>
                <AdminManagement />
              </Layout>
            </ProtectedRoute>
          } />


          <Route path="/platforms" element={
            <ProtectedRoute>
              <Layout>
                <Platforms />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/analytics" element={
            <ProtectedRoute>
              <Layout>
                <Analytics />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/settings" element={
            <ProtectedRoute>
              <Layout>
                <Settings />
              </Layout>
            </ProtectedRoute>
          } />
        </Routes>


      </AuthProvider>
    </Router>
  );
}

export default App;