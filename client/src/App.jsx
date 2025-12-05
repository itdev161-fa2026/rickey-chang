  import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
  import { useEffect, useState } from "react";
  import { AuthProvider } from './context/AuthProvider';
  import { Toaster } from "react-hot-toast";
  import ProtectedRoute from './components/ProtectedRoute';
  import Header from './components/Header';
  import Home from './pages/Home';
  import PostDetail from './pages/PostDetail';
  import RegisterPage from './pages/RegisterPage';
  import LoginPage from './pages/LoginPage';
  import CreatePost from './pages/CreatePost';
  import EditPost from './pages/EditPost';
  import './App.css';

  function App() {
    const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
    
    useEffect(() => {
      localStorage.setItem("theme", theme);
      document.documentElement.className = theme;
    }, [theme]);
    
    const toggleTheme = () => {
      setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    };

    return (
      <AuthProvider>
        <Router>
          <div className="App">
            <Toaster position="bottom-center" reverseOrder={false} />
            <Header theme={theme} toggleTheme={toggleTheme} />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/posts/:id" element={<PostDetail />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route
                path="/posts/create"
                element={
                  <ProtectedRoute>
                    <CreatePost />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/posts/:id/edit"
                element={
                  <ProtectedRoute>
                    <EditPost />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    );
  }

  export default App;