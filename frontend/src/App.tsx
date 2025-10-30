import ProtectedRoute from './shared/components/guards/ProtectedRoute';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  );
}

export default App;
