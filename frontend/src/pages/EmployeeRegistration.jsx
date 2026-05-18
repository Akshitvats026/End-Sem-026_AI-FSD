import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import styles from './EmployeeRegistration.module.css';

const EmployeeRegistration = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    skills: '',
    performanceScore: '',
    experience: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload = {
        ...formData,
        skills: formData.skills.split(',').map(s => s.trim()),
        performanceScore: Number(formData.performanceScore),
        experience: Number(formData.experience)
      };

      await api.post('/employees', payload);
      navigate('/employees');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add employee');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in">
      <h1 className="page-title">Register New Employee</h1>
      
      <div className={`${styles.formCard} glass-panel`}>
        {error && <div className="error-text" style={{marginBottom: '1rem', padding: '1rem', backgroundColor: '#FEF2F2', borderRadius: '8px'}}>{error}</div>}
        
        <form onSubmit={handleSubmit} className={styles.registrationForm}>
          <div className={styles.formGrid}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="name"
                className="input-field"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                className="input-field"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Department</label>
              <select 
                name="department" 
                className="input-field"
                value={formData.department}
                onChange={handleChange}
                required
              >
                <option value="">Select Department</option>
                <option value="Engineering">Engineering</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">Years of Experience</label>
              <input
                type="number"
                name="experience"
                className="input-field"
                value={formData.experience}
                onChange={handleChange}
                required
                min="0"
                placeholder="e.g. 5"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Skills (comma separated)</label>
            <input
              type="text"
              name="skills"
              className="input-field"
              value={formData.skills}
              onChange={handleChange}
              required
              placeholder="React, Node.js, MongoDB"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Initial Performance Score (0-100)</label>
            <input
              type="number"
              name="performanceScore"
              className="input-field"
              value={formData.performanceScore}
              onChange={handleChange}
              required
              min="0"
              max="100"
              placeholder="e.g. 85"
            />
          </div>
          
          <div className={styles.formActions}>
            <button 
              type="button" 
              className="btn-secondary"
              onClick={() => navigate('/employees')}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn-primary"
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Register Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeRegistration;
