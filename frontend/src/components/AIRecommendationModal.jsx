import React, { useState } from 'react';
import api from '../api/axios';
import styles from './AIRecommendationModal.module.css';
import { X, Sparkles, Loader } from 'lucide-react';

const AIRecommendationModal = ({ employee, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState(null);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('promotion');

  const getRecommendation = async (type) => {
    setActiveTab(type);
    setLoading(true);
    setError(null);
    try {
      const res = await api.post('/ai/recommend', {
        employeeId: employee._id,
        type
      });
      setRecommendation(res.data.recommendation);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to get recommendation from AI models');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <div className={styles.modalHeader}>
          <div className={styles.headerTitle}>
            <Sparkles className={styles.sparkleIcon} />
            <h2>AI Insights: {employee.name}</h2>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className={styles.modalBody}>
          <div className={styles.empBrief}>
            <span className={styles.badge}>{employee.department}</span>
            <span className={styles.badge}>Score: {employee.performanceScore}</span>
            <span className={styles.badge}>{employee.experience} yrs</span>
          </div>

          <div className={styles.tabs}>
            <button 
              className={`${styles.tabBtn} ${activeTab === 'promotion' ? styles.active : ''}`}
              onClick={() => getRecommendation('promotion')}
            >
              Promotion Readiness
            </button>
            <button 
              className={`${styles.tabBtn} ${activeTab === 'training' ? styles.active : ''}`}
              onClick={() => getRecommendation('training')}
            >
              Training Needs
            </button>
            <button 
              className={`${styles.tabBtn} ${activeTab === 'feedback' ? styles.active : ''}`}
              onClick={() => getRecommendation('feedback')}
            >
              Constructive Feedback
            </button>
          </div>

          <div className={styles.resultArea}>
            {loading ? (
              <div className={styles.loadingState}>
                <Loader className={styles.spinner} size={32} />
                <p>AI is analyzing {employee.name}'s profile...</p>
              </div>
            ) : error ? (
              <div className={styles.errorState}>{error}</div>
            ) : recommendation ? (
              <div className={styles.recommendationResult}>
                {recommendation.split('\n').map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            ) : (
              <div className={styles.emptyState}>
                Select an insight type above to generate AI recommendations.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIRecommendationModal;
