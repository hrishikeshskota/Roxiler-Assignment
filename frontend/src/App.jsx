import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import ChangePassword from './pages/ChangePassword';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminUserDetail from './pages/admin/AdminUserDetail';
import AdminAddUser from './pages/admin/AdminAddUser';
import AdminStores from './pages/admin/AdminStores';
import AdminAddStore from './pages/admin/AdminAddStore';
import UserStores from './pages/UserStores';
import OwnerDashboard from './pages/OwnerDashboard';

function PrivateRoute({ children, roles }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function HomeRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'ADMIN') return <Navigate to="/admin" replace />;
  if (user.role === 'STORE_OWNER') return <Navigate to="/owner" replace />;
  return <Navigate to="/stores" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/password"
        element={
          <PrivateRoute roles={['ADMIN', 'USER', 'STORE_OWNER']}>
            <ChangePassword />
          </PrivateRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <PrivateRoute roles={['ADMIN']}>
            <AdminDashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <PrivateRoute roles={['ADMIN']}>
            <AdminUsers mode="all" />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/users/admins"
        element={
          <PrivateRoute roles={['ADMIN']}>
            <AdminUsers mode="admins" />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/users/normal"
        element={
          <PrivateRoute roles={['ADMIN']}>
            <AdminUsers mode="normal" />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/users/new"
        element={
          <PrivateRoute roles={['ADMIN']}>
            <AdminAddUser />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/users/:id"
        element={
          <PrivateRoute roles={['ADMIN']}>
            <AdminUserDetail />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/stores"
        element={
          <PrivateRoute roles={['ADMIN']}>
            <AdminStores />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/stores/new"
        element={
          <PrivateRoute roles={['ADMIN']}>
            <AdminAddStore />
          </PrivateRoute>
        }
      />

      <Route
        path="/stores"
        element={
          <PrivateRoute roles={['USER']}>
            <UserStores />
          </PrivateRoute>
        }
      />

      <Route
        path="/owner"
        element={
          <PrivateRoute roles={['STORE_OWNER']}>
            <OwnerDashboard />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}
