import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import styles from './Sidebar.module.css';
import { Home, Users, UserPlus, BarChart2, Award, LogOut } from 'lucide-react';

const Sidebar = () => {
  const { logout, user } = useContext(AuthContext);

  return (
    <div className={styles.sidebar}>
      <div className={styles.logoContainer}>
        <div className={styles.logoIcon}>AI</div>
        <h2 className={styles.logoText}>PerfAI</h2>
      </div>
      
      <div className={styles.userInfo}>
        <div className={styles.avatar}>{user?.name?.charAt(0) || 'U'}</div>
        <div className={styles.userDetails}>
          <p className={styles.userName}>{user?.name || 'User'}</p>
          <p className={styles.userRole}>HR Admin</p>
        </div>
      </div>

      <nav className={styles.navLinks}>
        <NavLink to="/" className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem} end>
          <Home size={20} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/employees" className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}>
          <Users size={20} />
          <span>Employee List</span>
        </NavLink>
        <NavLink to="/employees/new" className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}>
          <UserPlus size={20} />
          <span>Add Employee</span>
        </NavLink>
        <NavLink to="/analytics" className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}>
          <BarChart2 size={20} />
          <span>Analytics</span>
        </NavLink>
        <NavLink to="/ranking" className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}>
          <Award size={20} />
          <span>Ranking</span>
        </NavLink>
      </nav>

      <div className={styles.logoutContainer}>
        <button onClick={logout} className={styles.logoutBtn}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
