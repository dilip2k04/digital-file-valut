import { useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('login');
  const [userId, setUserId] = useState(null);

  const handleLogin = (loggedInUserId) => {
    setUserId(loggedInUserId);
  };

  const handleLogout = () => {
    setUserId(null);
    setCurrentView('login');
    localStorage.removeItem('authToken');
  };

  if (userId) {
    return (
      <div className="app">
        <nav>
          <button onClick={handleLogout}>Logout</button>
        </nav>
        <Dashboard userId={userId} />
      </div>
    );
  }

  return (
    <div className="app">
      <nav>
        <button onClick={() => setCurrentView('login')}>Login</button>
        <button onClick={() => setCurrentView('register')}>Register</button>
      </nav>
      
      {currentView === 'login' ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Register onRegister={() => setCurrentView('login')} />
      )}
    </div>
  );
}

export default App;