import { useEffect, useState } from 'react';
import api from '../services/api';

interface Doctor {
  id: number;
  user: {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
    full_name: string;
    phone?: string;
  };
  specialization: string;
  description?: string;
  qualifications?: string;
  experience_years: number;
  rating: number;
  total_reviews: number;
  license_number?: string;
}

export default function Doctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    email: '',
    first_name: '',
    last_name: '',
    phone: '',
    specialization: '',
    description: '',
    qualifications: '',
    experience_years: 0,
    license_number: '',
  });
  const [editForm, setEditForm] = useState({
    specialization: '',
    description: '',
    qualifications: '',
    experience_years: 0,
    license_number: '',
  });

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await api.get('/admin/doctors');
      setDoctors(response.data);
    } catch (error) {
      console.error('Error fetching doctors:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (doctorId: number) => {
    if (!confirm('Are you sure you want to delete this doctor?')) return;

    try {
      await api.delete(`/admin/doctors/${doctorId}`);
      fetchDoctors();
      alert('Doctor deleted successfully!');
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to delete doctor');
    }
  };

  const handleEdit = (doctor: Doctor) => {
    setEditingId(doctor.id);
    setEditForm({
      specialization: doctor.specialization || '',
      description: doctor.description || '',
      qualifications: doctor.qualifications || '',
      experience_years: doctor.experience_years || 0,
      license_number: doctor.license_number || '',
    });
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await api.post('/admin/doctors', {
        user: {
          email: formData.email,
          first_name: formData.first_name,
          last_name: formData.last_name,
          phone: formData.phone,
        },
        doctor: {
          specialization: formData.specialization,
          description: formData.description,
          qualifications: formData.qualifications,
          experience_years: formData.experience_years,
          license_number: formData.license_number,
        },
      });
      const password = response.data.password;
      const email = response.data.email || formData.email;
      alert(`Doctor created!\n\nEmail: ${email}\nPassword: ${password}\n\nCredentials have been sent via email.`);
      setShowAddForm(false);
      setFormData({
        email: '',
        first_name: '',
        last_name: '',
        phone: '',
        specialization: '',
        description: '',
        qualifications: '',
        experience_years: 0,
        license_number: '',
      });
      fetchDoctors();
    } catch (error: any) {
      alert(error.response?.data?.errors?.[0] || error.response?.data?.error || 'Failed to create doctor');
    }
  };

  const handleUpdate = async (doctorId: number) => {
    try {
      await api.patch(`/admin/doctors/${doctorId}`, {
        doctor: editForm,
      });
      setEditingId(null);
      fetchDoctors();
      alert('Doctor updated successfully!');
    } catch (error: any) {
      alert(error.response?.data?.errors?.[0] || 'Failed to update doctor');
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>;
  }

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ margin: 0, color: '#2c3e50' }}>Doctors Management</h1>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#27ae60',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          {showAddForm ? 'Cancel' : '+ Add Doctor'}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAdd} style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          marginBottom: '2rem'
        }}>
          <h2 style={{ marginBottom: '1rem', color: '#2c3e50' }}>Add New Doctor</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50' }}>
                First Name *
              </label>
              <input
                type="text"
                value={formData.first_name}
                onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                required
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px'
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50' }}>
                Last Name *
              </label>
              <input
                type="text"
                value={formData.last_name}
                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                required
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px'
                }}
              />
            </div>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50' }}>
              Email *
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50' }}>
              Phone
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50' }}>
              Specialization *
            </label>
            <input
              type="text"
              value={formData.specialization}
              onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
              required
              style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50' }}>
              License Number *
            </label>
            <input
              type="text"
              value={formData.license_number}
              onChange={(e) => setFormData({ ...formData, license_number: e.target.value })}
              required
              style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50' }}>
              Qualifications
            </label>
            <input
              type="text"
              value={formData.qualifications}
              onChange={(e) => setFormData({ ...formData, qualifications: e.target.value })}
              placeholder="e.g., MD, PhD, FACC"
              style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50' }}>
              Experience (Years) *
            </label>
            <input
              type="number"
              value={formData.experience_years}
              onChange={(e) => setFormData({ ...formData, experience_years: parseInt(e.target.value) || 0 })}
              required
              min="0"
              style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50' }}>
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
          </div>
          <button
            type="submit"
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Create Doctor
          </button>
        </form>
      )}

      <div style={{ display: 'grid', gap: '1.5rem' }}>
        {doctors.map((doctor) => (
          <div
            key={doctor.id}
            style={{
              backgroundColor: 'white',
              padding: '1.5rem',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              border: '1px solid #ddd'
            }}
          >
            {editingId === doctor.id ? (
              <div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50' }}>
                    Specialization
                  </label>
                  <input
                    type="text"
                    value={editForm.specialization}
                    onChange={(e) => setEditForm({ ...editForm, specialization: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      border: '1px solid #ddd',
                      borderRadius: '4px'
                    }}
                  />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50' }}>
                    Description
                  </label>
                  <textarea
                    value={editForm.description}
                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                    rows={3}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      border: '1px solid #ddd',
                      borderRadius: '4px'
                    }}
                  />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50' }}>
                    Experience (Years)
                  </label>
                  <input
                    type="number"
                    value={editForm.experience_years}
                    onChange={(e) => setEditForm({ ...editForm, experience_years: parseInt(e.target.value) || 0 })}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      border: '1px solid #ddd',
                      borderRadius: '4px'
                    }}
                  />
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button
                    onClick={() => handleUpdate(doctor.id)}
                    style={{
                      padding: '0.5rem 1rem',
                      backgroundColor: '#27ae60',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    style={{
                      padding: '0.5rem 1rem',
                      backgroundColor: '#95a5a6',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div>
                    <h3 style={{ margin: 0, color: '#2c3e50' }}>{doctor.user.full_name}</h3>
                    <p style={{ margin: '0.5rem 0', color: '#7f8c8d' }}>Email: {doctor.user.email}</p>
                    {doctor.user.phone && (
                      <p style={{ margin: '0.5rem 0', color: '#7f8c8d' }}>Phone: {doctor.user.phone}</p>
                    )}
                    <p style={{ margin: '0.5rem 0', color: '#7f8c8d' }}>
                      Specialization: {doctor.specialization}
                    </p>
                    <p style={{ margin: '0.5rem 0', color: '#7f8c8d' }}>
                      Experience: {doctor.experience_years} years
                    </p>
                    <p style={{ margin: '0.5rem 0', color: '#7f8c8d' }}>
                      Rating: {doctor.rating.toFixed(1)}⭐ ({doctor.total_reviews} reviews)
                    </p>
                    {doctor.description && (
                      <p style={{ margin: '0.5rem 0', color: '#555' }}>{doctor.description}</p>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      onClick={() => handleEdit(doctor)}
                      style={{
                        padding: '0.5rem 1rem',
                        backgroundColor: '#3498db',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(doctor.id)}
                      style={{
                        padding: '0.5rem 1rem',
                        backgroundColor: '#e74c3c',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

