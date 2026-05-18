import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import styles from './Dashboard.module.css';
import { Users, TrendingUp, Award, Activity } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    avgPerformance: 0,
    topDepartment: '-',
  });
  const [recentEmployees, setRecentEmployees] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await api.get('/employees');
        const employees = res.data;
        
        const total = employees.length;
        const avg = total > 0 ? (employees.reduce((acc, emp) => acc + emp.performanceScore, 0) / total).toFixed(1) : 0;
        
        // Find top department
        const depts = {};
        employees.forEach(emp => {
          depts[emp.department] = (depts[emp.department] || 0) + 1;
        });
        const topDept = Object.keys(depts).sort((a, b) => depts[b] - depts[a])[0] || '-';

        setStats({ totalEmployees: total, avgPerformance: avg, topDepartment: topDept });
        
        // Get 3 most recent
        setRecentEmployees(employees.slice(-3).reverse());
      } catch (err) {
        console.error("Failed to fetch employees", err);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="fade-in">
      <h1 className="page-title">Dashboard Overview</h1>
      
      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} glass-panel`}>
          <div className={styles.statIcon} style={{backgroundColor: 'var(--accent-peach)', color: '#D84315'}}>
            <Users size={24} />
          </div>
          <div className={styles.statInfo}>
            <h3>Total Employees</h3>
            <p className={styles.statValue}>{stats.totalEmployees}</p>
          </div>
        </div>
        
        <div className={`${styles.statCard} glass-panel`}>
          <div className={styles.statIcon} style={{backgroundColor: 'var(--accent-green)', color: '#2E7D32'}}>
            <Activity size={24} />
          </div>
          <div className={styles.statInfo}>
            <h3>Avg Performance</h3>
            <p className={styles.statValue}>{stats.avgPerformance}/100</p>
          </div>
        </div>
        
        <div className={`${styles.statCard} glass-panel`}>
          <div className={styles.statIcon} style={{backgroundColor: 'var(--accent-yellow)', color: '#F57F17'}}>
            <Award size={24} />
          </div>
          <div className={styles.statInfo}>
            <h3>Top Department</h3>
            <p className={styles.statValue}>{stats.topDepartment}</p>
          </div>
        </div>
      </div>

      <div className={styles.recentSection}>
        <div className={styles.sectionHeader}>
          <h2>Recently Added</h2>
          <Link to="/employees" className={styles.viewAll}>View All</Link>
        </div>
        
        <div className={styles.recentGrid}>
          {recentEmployees.map(emp => (
            <div key={emp._id} className={`${styles.employeeCard} glass-panel`}>
              <div className={styles.cardHeader}>
                <div className={styles.empAvatar}>{emp.name.charAt(0)}</div>
                <div>
                  <h4>{emp.name}</h4>
                  <p>{emp.department}</p>
                </div>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.scoreBadge}>
                  Score: {emp.performanceScore}
                </div>
                <div className={styles.expBadge}>
                  {emp.experience} yrs exp
                </div>
              </div>
            </div>
          ))}
          {recentEmployees.length === 0 && (
            <p>No employees found. <Link to="/employees/new">Add one</Link></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
