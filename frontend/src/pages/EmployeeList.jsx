import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import styles from './EmployeeList.module.css';
import { Search, Filter, Sparkles, Edit2, Trash2 } from 'lucide-react';
import AIRecommendationModal from '../components/AIRecommendationModal';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);

  useEffect(() => {
    fetchEmployees();
  }, [searchTerm, departmentFilter]);

  const fetchEmployees = async () => {
    try {
      let url = '/employees';
      if (searchTerm || departmentFilter) {
        url = `/employees/search?`;
        if (searchTerm) url += `name=${searchTerm}&`;
        if (departmentFilter) url += `department=${departmentFilter}`;
      }
      const res = await api.get(url);
      setEmployees(res.data);
    } catch (err) {
      console.error("Failed to fetch employees", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        await api.delete(`/employees/${id}`);
        fetchEmployees();
      } catch (err) {
        console.error("Failed to delete", err);
      }
    }
  };

  const openAIModal = (employee) => {
    setSelectedEmployee(employee);
    setIsAIModalOpen(true);
  };

  return (
    <div className="fade-in">
      <div className={styles.header}>
        <h1 className="page-title">Employee Directory</h1>
        <Link to="/employees/new" className="btn-primary">Add Employee</Link>
      </div>

      <div className={`${styles.filterSection} glass-panel`}>
        <div className={styles.searchBox}>
          <Search size={20} className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Search by name..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>
        
        <div className={styles.filterBox}>
          <Filter size={20} className={styles.filterIcon} />
          <select 
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            className={styles.filterSelect}
          >
            <option value="">All Departments</option>
            <option value="Engineering">Engineering</option>
            <option value="Design">Design</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
          </select>
        </div>
      </div>

      <div className={`${styles.tableContainer} glass-panel`}>
        <table className={styles.employeeTable}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Department</th>
              <th>Score</th>
              <th>Experience</th>
              <th>Skills</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.length > 0 ? (
              employees.map(emp => (
                <tr key={emp._id}>
                  <td>
                    <div className={styles.empNameCell}>
                      <div className={styles.avatarMini}>{emp.name.charAt(0)}</div>
                      <div>
                        <div className={styles.empName}>{emp.name}</div>
                        <div className={styles.empEmail}>{emp.email}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className={styles.deptBadge}>{emp.department}</span></td>
                  <td>
                    <div className={styles.scoreBar}>
                      <div 
                        className={styles.scoreFill} 
                        style={{
                          width: `${emp.performanceScore}%`,
                          backgroundColor: emp.performanceScore > 80 ? '#4CAF50' : emp.performanceScore > 60 ? '#FF9800' : '#F44336'
                        }}
                      ></div>
                    </div>
                    <span className={styles.scoreText}>{emp.performanceScore}/100</span>
                  </td>
                  <td>{emp.experience} yrs</td>
                  <td>
                    <div className={styles.skillsList}>
                      {emp.skills.slice(0, 2).map((skill, idx) => (
                        <span key={idx} className={styles.skillBadge}>{skill}</span>
                      ))}
                      {emp.skills.length > 2 && (
                        <span className={styles.skillBadge}>+{emp.skills.length - 2}</span>
                      )}
                    </div>
                  </td>
                  <td>
                    <div className={styles.actionButtons}>
                      <button 
                        className={`${styles.actionBtn} ${styles.aiBtn}`}
                        onClick={() => openAIModal(emp)}
                        title="AI Insights"
                      >
                        <Sparkles size={18} />
                      </button>
                      <button 
                        className={`${styles.actionBtn} ${styles.deleteBtn}`}
                        onClick={() => handleDelete(emp._id)}
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className={styles.noData}>
                  No employees found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isAIModalOpen && selectedEmployee && (
        <AIRecommendationModal 
          employee={selectedEmployee} 
          onClose={() => setIsAIModalOpen(false)} 
        />
      )}
    </div>
  );
};

export default EmployeeList;
