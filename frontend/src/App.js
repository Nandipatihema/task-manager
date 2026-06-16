import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Tasks from './pages/Tasks/Tasks';

function App() {
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem('token'));
  const [key, setKey] = useState(0);

  useEffect(() => {
    const checkAuth = () => {
      setIsAuth(!!localStorage.getItem('token'));
      setKey(prev => prev + 1);
    };
    window.addEventListener('storage', checkAuth);
    return () => window.removeEventListener('storage', checkAuth);
  }, []);

  return (
    <BrowserRouter key={key}>
      <Routes>
        <Route 
          path="/login" 
          element={!isAuth ? <Login setAuth={setIsAuth} /> : <Navigate to="/tasks" replace />} 
        />
        <Route 
          path="/register" 
          element={!isAuth ? <Register /> : <Navigate to="/tasks" replace />} 
        />
        <Route 
          path="/tasks" 
          element={isAuth ? <Tasks setAuth={setIsAuth} /> : <Navigate to="/login" replace />} 
        />
        <Route 
          path="/" 
          element={<Navigate to={isAuth ? "/tasks" : "/login"} replace />} 
        />
      </Routes>
    </BrowserRouter>
  );
}
export default App;