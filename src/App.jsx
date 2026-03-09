import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Orders from './pages/Orders';
import OrderDetails from './pages/OrderDetails';
import Reports from './pages/Reports';
import Customers from './pages/Customers';
import CustomerDetail from './pages/CustomerDetail';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />

        {/* All authenticated users */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<DashboardLayout />}>

            {/* Dashboard — all authenticated roles */}
            <Route index element={<Dashboard />} />

            {/* Orders — all authenticated roles */}
            <Route path="orders">
              <Route index element={<Orders />} />
              <Route path=":id" element={<OrderDetails />} />
            </Route>

            {/* Inventory — admin & manager only */}
            <Route element={<ProtectedRoute allowedRoles={['admin', 'manager']} />}>
              <Route path="inventory" element={<Inventory />} />
            </Route>

            {/* Reports — admin only */}
            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
              <Route path="reports" element={<Reports />} />
            </Route>

            {/* Customers — admin & manager only */}
            <Route element={<ProtectedRoute allowedRoles={['admin', 'manager']} />}>
              <Route path="customers">
                <Route index element={<Customers />} />
                <Route path=":customerName" element={<CustomerDetail />} />
              </Route>
            </Route>

          </Route>
        </Route>

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
