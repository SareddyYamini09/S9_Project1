import React, { useState } from 'react';

function Master() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' })); // Clear error on change
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.match(/^\S+@\S+\.\S+$/)) newErrors.email = 'Valid email required';
    if (formData.password.length < 6) newErrors.password = 'Password must be 6+ characters';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
    console.log('Form submitted:', formData); // Replace with API call
    // Reset form if needed: setFormData({ name: '', email: '', password: '' });
  };

  return (
    <div style={{
      maxWidth: '400px',
      margin: '50px auto',
      padding: '30px',
      backgroundColor: '#fff',
      borderRadius: '10px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{
        textAlign: 'center',
        color: '#333',
        marginBottom: '30px'
      }}>REGISTRATION FORM</h1>
      
      {submitted && (
        <div style={{
          padding: '12px',
          backgroundColor: '#d4edda',
          color: '#155724',
          borderRadius: '6px',
          marginBottom: '20px',
          textAlign: 'center'
        }}>
          Registration successful for {formData.name}!
        </div>
      )}
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label htmlFor="name" style={{ fontWeight: 'bold', color: '#555', fontSize: '16px' }}>Name:</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            value={formData.name}
            onChange={handleChange}
            required 
            style={{
              padding: '12px',
              border: errors.name ? '2px solid #f44336' : '2px solid #ddd',
              borderRadius: '6px',
              fontSize: '16px'
            }}
          />
          {errors.name && <span style={{ color: '#f44336', fontSize: '14px' }}>{errors.name}</span>}
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label htmlFor="email" style={{ fontWeight: 'bold', color: '#555', fontSize: '16px' }}>Email:</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            value={formData.email}
            onChange={handleChange}
            required 
            style={{
              padding: '12px',
              border: errors.email ? '2px solid #f44336' : '2px solid #ddd',
              borderRadius: '6px',
              fontSize: '16px'
            }}
          />
          {errors.email && <span style={{ color: '#f44336', fontSize: '14px' }}>{errors.email}</span>}
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label htmlFor="password" style={{ fontWeight: 'bold', color: '#555', fontSize: '16px' }}>Password:</label>
          <input 
            type="password" 
            id="password" 
            name="password" 
            value={formData.password}
            onChange={handleChange}
            required 
            style={{
              padding: '12px',
              border: errors.password ? '2px solid #f44336' : '2px solid #ddd',
              borderRadius: '6px',
              fontSize: '16px'
            }}
          />
          {errors.password && <span style={{ color: '#f44336', fontSize: '14px' }}>{errors.password}</span>}
        </div>
        
        <input 
          type="submit" 
          value={submitted ? "Registered!" : "Register"} 
          style={{
            padding: '14px',
            backgroundColor: submitted ? '#28a745' : '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '18px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        />
      </form>
    </div>
  );
}

export default Master;
