import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import styles from './Analytics.module.css';
import { BarChart2, PieChart, TrendingUp } from 'lucide-react';

const Analytics = () => {
  const [departmentStats, setDepartmentStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.get('/employees');
        const employees = res.data;
        
        const deptMap = {};
        
        employees.forEach(emp => {
          if (!deptMap[emp.department]) {
            deptMap[emp.department] = {
              count: 0,
              totalScore: 0,
              avgExperience: 0,
              totalExp: 0
            };
          }
          
          deptMap[emp.department].count += 1;
          deptMap[emp.department].totalScore += emp.performanceScore;
          deptMap[emp.department].totalExp += emp.experience;
        });

        const stats = Object.keys(deptMap).map(dept => ({
          department: dept,
          count: deptMap[dept].count,
          avgScore: (deptMap[dept].totalScore / deptMap[dept].count).toFixed(1),
          avgExperience: (deptMap[dept].totalExp / deptMap[dept].count).toFixed(1)
        }));

        setDepartmentStats(stats.sort((a, b) => b.avgScore - a.avgScore));
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch analytics", err);
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) return <div>Loading Analytics...</div>;

  return (
    <div className="fade-in">
      <h1 className="page-title">Department Analytics</h1>
      
      <div className={`${styles.analyticsContainer} glass-panel`}>
        <div className={styles.chartHeader}>
          <BarChart2 className={styles.chartIcon} />
          <h2>Performance by Department</h2>
        </div>
        
        <div className={styles.barChart}>
          {departmentStats.map((stat, idx) => (
            <div key={idx} className={styles.barRow}>
              <div className={styles.barLabel}>
                <span className={styles.deptName}>{stat.department}</span>
                <span className={styles.empCount}>({stat.count} employees)</span>
              </div>
              <div className={styles.barTrack}>
                <div 
                  className={styles.barFill} 
                  style={{ 
                    width: `${stat.avgScore}%`,
                    background: `linear-gradient(90deg, var(--primary-color), var(--secondary-color))` 
                  }}
                >
                  <span className={styles.barValue}>{stat.avgScore}</span>
                </div>
              </div>
            </div>
          ))}
          {departmentStats.length === 0 && <p>No data available</p>}
        </div>
      </div>
      
      <div className={styles.insightsGrid}>
        <div className={`${styles.insightCard} glass-panel`}>
          <h3>Highest Performing</h3>
          <p className={styles.insightValue}>
            {departmentStats.length > 0 ? departmentStats[0].department : '-'}
          </p>
        </div>
        <div className={`${styles.insightCard} glass-panel`}>
          <h3>Most Experienced Team</h3>
          <p className={styles.insightValue}>
            {departmentStats.length > 0 ? [...departmentStats].sort((a, b) => b.avgExperience - a.avgExperience)[0].department : '-'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
