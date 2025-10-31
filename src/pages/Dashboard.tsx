import { useEffect, useState } from 'react';
import api from '../services/api';

interface Analytics {
  total_users: number;
  total_patients: number;
  total_doctors: number;
  total_appointments: number;
  pending_appointments: number;
  approved_appointments: number;
  rejected_appointments: number;
  total_reviews: number;
  average_doctor_rating: number | string;
}

export default function Dashboard() {
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await api.get('/admin/analytics');
      // Ensure average_doctor_rating is a number
      const data = {
        ...response.data,
        average_doctor_rating: typeof response.data.average_doctor_rating === 'string' 
          ? parseFloat(response.data.average_doctor_rating) 
          : response.data.average_doctor_rating
      };
      setAnalytics(data);
    } catch (error: any) {
      console.error('Error fetching analytics:', error);
      console.error('Error details:', error.response?.data || error.message);
      // Still set loading to false even on error
      setAnalytics(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ 
        padding: '2rem', 
        textAlign: 'center', 
        width: '100%',
        minHeight: 'calc(100vh - 4rem)',
        color: '#2c3e50'
      }}>
        <h2>Loading analytics...</h2>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div style={{ 
        padding: '2rem', 
        textAlign: 'center',
        width: '100%',
        minHeight: 'calc(100vh - 4rem)',
        color: '#2c3e50'
      }}>
        <h2 style={{ color: '#e74c3c' }}>Failed to load analytics</h2>
        <p>Please check your connection and try again.</p>
        <button 
          onClick={() => {
            setLoading(true);
            fetchAnalytics();
          }}
          style={{
            marginTop: '1rem',
            padding: '0.5rem 1rem',
            backgroundColor: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{ 
      padding: '2rem',
      width: '100%',
      minHeight: 'calc(100vh - 4rem)'
    }}>
      <h1 style={{ marginBottom: '2rem', color: '#2c3e50', fontSize: '2rem', fontWeight: 'bold' }}>Dashboard</h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        <div style={{
          backgroundColor: '#fff',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #3498db'
        }}>
          <h3 style={{ margin: 0, color: '#7f8c8d', fontSize: '0.9rem' }}>Total Users</h3>
          <p style={{ margin: '0.5rem 0 0 0', fontSize: '2rem', fontWeight: 'bold', color: '#3498db' }}>
            {analytics.total_users}
          </p>
        </div>

        <div style={{
          backgroundColor: '#fff',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #27ae60'
        }}>
          <h3 style={{ margin: 0, color: '#7f8c8d', fontSize: '0.9rem' }}>Total Patients</h3>
          <p style={{ margin: '0.5rem 0 0 0', fontSize: '2rem', fontWeight: 'bold', color: '#27ae60' }}>
            {analytics.total_patients}
          </p>
        </div>

        <div style={{
          backgroundColor: '#fff',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #9b59b6'
        }}>
          <h3 style={{ margin: 0, color: '#7f8c8d', fontSize: '0.9rem' }}>Total Doctors</h3>
          <p style={{ margin: '0.5rem 0 0 0', fontSize: '2rem', fontWeight: 'bold', color: '#9b59b6' }}>
            {analytics.total_doctors}
          </p>
        </div>

        <div style={{
          backgroundColor: '#fff',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #f39c12'
        }}>
          <h3 style={{ margin: 0, color: '#7f8c8d', fontSize: '0.9rem' }}>Total Appointments</h3>
          <p style={{ margin: '0.5rem 0 0 0', fontSize: '2rem', fontWeight: 'bold', color: '#f39c12' }}>
            {analytics.total_appointments}
          </p>
        </div>

        <div style={{
          backgroundColor: '#fff',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #f39c12'
        }}>
          <h3 style={{ margin: 0, color: '#7f8c8d', fontSize: '0.9rem' }}>Pending</h3>
          <p style={{ margin: '0.5rem 0 0 0', fontSize: '2rem', fontWeight: 'bold', color: '#f39c12' }}>
            {analytics.pending_appointments}
          </p>
        </div>

        <div style={{
          backgroundColor: '#fff',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #27ae60'
        }}>
          <h3 style={{ margin: 0, color: '#7f8c8d', fontSize: '0.9rem' }}>Approved</h3>
          <p style={{ margin: '0.5rem 0 0 0', fontSize: '2rem', fontWeight: 'bold', color: '#27ae60' }}>
            {analytics.approved_appointments}
          </p>
        </div>

        <div style={{
          backgroundColor: '#fff',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #e74c3c'
        }}>
          <h3 style={{ margin: 0, color: '#7f8c8d', fontSize: '0.9rem' }}>Rejected</h3>
          <p style={{ margin: '0.5rem 0 0 0', fontSize: '2rem', fontWeight: 'bold', color: '#e74c3c' }}>
            {analytics.rejected_appointments}
          </p>
        </div>

        <div style={{
          backgroundColor: '#fff',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #1abc9c'
        }}>
          <h3 style={{ margin: 0, color: '#7f8c8d', fontSize: '0.9rem' }}>Total Reviews</h3>
          <p style={{ margin: '0.5rem 0 0 0', fontSize: '2rem', fontWeight: 'bold', color: '#1abc9c' }}>
            {analytics.total_reviews}
          </p>
        </div>

        <div style={{
          backgroundColor: '#fff',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #e67e22'
        }}>
          <h3 style={{ margin: 0, color: '#7f8c8d', fontSize: '0.9rem' }}>Avg Doctor Rating</h3>
          <p style={{ margin: '0.5rem 0 0 0', fontSize: '2rem', fontWeight: 'bold', color: '#e67e22' }}>
            {typeof analytics.average_doctor_rating === 'string' 
              ? parseFloat(analytics.average_doctor_rating).toFixed(1) 
              : analytics.average_doctor_rating.toFixed(1)}⭐
          </p>
        </div>
      </div>
    </div>
  );
}

