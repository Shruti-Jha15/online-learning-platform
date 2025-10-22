import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, LogOut, BookOpen, Trophy } from 'lucide-react';
import AuthContext from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully!');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to={user ? "/dashboard" : "/"} className="navbar-brand">
            <BookOpen size={24} />
            <span>Elite Learning</span>
          </Link>
          
          {user && (
            <div className="navbar-menu">
              <Link to="/dashboard" className="navbar-link">
                Dashboard
              </Link>
              <Link to="/profile" className="navbar-link">
                Profile
              </Link>
              <div className="navbar-user">
                <User size={20} />
                <span>{user.name}</span>
                <button onClick={handleLogout} className="navbar-logout">
                  <LogOut size={20} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
