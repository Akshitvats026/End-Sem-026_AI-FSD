import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import styles from './Ranking.module.css';
import { Trophy, Medal, Sparkles } from 'lucide-react';

const Ranking = () => {
  const [topEmployees, setTopEmployees] = useState([]);
  const [aiSummary, setAiSummary] = useState('');
  const [loading, setLoading] = useState(true);
  const [generatingAI, setGeneratingAI] = useState(false);

  useEffect(() => {
    fetchRankings();
  }, []);

  const fetchRankings = async () => {
    try {
      const res = await api.get('/employees');
      // Sort by performance score descending
      const sorted = res.data.sort((a, b) => b.performanceScore - a.performanceScore).slice(0, 5);
      setTopEmployees(sorted);
      setLoading(false);
    } catch (err) {
      console.error("Failed to fetch rankings", err);
      setLoading(false);
    }
  };

  const generateAISummary = async () => {
    setGeneratingAI(true);
    try {
      const res = await api.post('/ai/recommend', {
        type: 'ranking'
      });
      setAiSummary(res.data.recommendation);
    } catch (err) {
      setAiSummary('Failed to generate AI summary.');
    } finally {
      setGeneratingAI(false);
    }
  };

  if (loading) return <div>Loading Rankings...</div>;

  return (
    <div className="fade-in">
      <div className={styles.header}>
        <h1 className="page-title">Top Performers</h1>
        <button 
          className="btn-primary" 
          onClick={generateAISummary}
          disabled={generatingAI || topEmployees.length === 0}
          style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}
        >
          <Sparkles size={18} />
          {generatingAI ? 'Analyzing...' : 'Generate AI Summary'}
        </button>
      </div>

      {aiSummary && (
        <div className={`${styles.aiSummaryCard} glass-panel`}>
          <div className={styles.aiHeader}>
            <Sparkles className={styles.aiIcon} />
            <h3>AI Leadership Insights</h3>
          </div>
          <p>{aiSummary}</p>
        </div>
      )}

      <div className={styles.rankingList}>
        {topEmployees.map((emp, index) => (
          <div key={emp._id} className={`${styles.rankingCard} glass-panel`}>
            <div className={styles.rankBadge}>
              {index === 0 ? <Trophy size={28} color="#FFD700" /> : 
               index === 1 ? <Medal size={28} color="#C0C0C0" /> :
               index === 2 ? <Medal size={28} color="#CD7F32" /> : 
               <span className={styles.rankNumber}>#{index + 1}</span>}
            </div>
            
            <div className={styles.empInfo}>
              <h2>{emp.name}</h2>
              <p>{emp.department} • {emp.experience} yrs experience</p>
            </div>
            
            <div className={styles.scoreInfo}>
              <div className={styles.scoreCircle}>
                <span>{emp.performanceScore}</span>
              </div>
            </div>
          </div>
        ))}
        
        {topEmployees.length === 0 && (
          <div className={`${styles.rankingCard} glass-panel`} style={{justifyContent: 'center'}}>
            <p>No employees found to rank.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Ranking;
