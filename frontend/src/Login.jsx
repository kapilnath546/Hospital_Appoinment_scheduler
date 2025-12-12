import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8080/api/auth/login', formData);
            localStorage.setItem('user', JSON.stringify(response.data));
            setMessage('Login Successful! Welcome, ' + response.data.name);

            setTimeout(() => {
                navigate('/dashboard');
            }, 1000);

        } catch (error) {
            setMessage('Login Failed: Invalid Email or Password');
        }
    };

    // --- STYLES OBJECT ---
    const styles = {
        container: {
            // FIX: These lines ensure the background covers the whole screen
            position: 'fixed', 
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            overflowY: 'auto', // Allows scrolling on small screens
            boxSizing: 'border-box',
            
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
            padding: '20px'
        },
        card: {
            width: '100%',
            maxWidth: '450px',
            backgroundColor: 'white',
            padding: '50px',
            borderRadius: '15px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
            textAlign: 'center',
            position: 'relative' // Keeps card above background
        },
        title: {
            marginBottom: '30px',
            color: '#2d3748',
            fontSize: '28px',
            fontWeight: '700',
            letterSpacing: '-0.5px'
        },
        inputGroup: {
            marginBottom: '20px',
            textAlign: 'left'
        },
        label: {
            display: 'block',
            marginBottom: '8px',
            color: '#4a5568',
            fontSize: '14px',
            fontWeight: '600'
        },
        input: {
            width: '100%',
            padding: '14px 16px',
            borderRadius: '8px',
            border: '2px solid #e2e8f0',
            fontSize: '16px',
            boxSizing: 'border-box',
            outline: 'none',
            transition: 'all 0.3s ease',
            backgroundColor: '#f7fafc',
            fontFamily: "'Segoe UI', sans-serif"
        },
        button: {
            width: '100%',
            padding: '14px',
            backgroundColor: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            cursor: 'pointer',
            marginTop: '15px',
            fontWeight: '700',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
        },
        message: {
            marginTop: '20px',
            padding: '12px 15px',
            borderRadius: '8px',
            color: message.includes('Failed') ? '#c53030' : '#22543d',
            fontWeight: '600',
            backgroundColor: message.includes('Failed') ? '#fff5f5' : '#f0fff4',
            fontSize: '14px'
        },
        footerText: {
            marginTop: '25px',
            color: '#718096',
            fontSize: '14px'
        },
        link: {
            color: '#667eea',
            textDecoration: 'none',
            fontWeight: '700'
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Hospital Portal Login</h2>
                
                <form onSubmit={handleSubmit}>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>📧 Email Address</label>
                        <input 
                            name="email" 
                            type="email" 
                            placeholder="Enter your email"
                            onChange={handleChange} 
                            style={styles.input}
                            required
                            onFocus={(e) => e.target.style.borderColor = '#667eea'}
                            onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                        />
                    </div>
                    
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>🔐 Password</label>
                        <input 
                            name="password" 
                            type="password" 
                            placeholder="Enter your password"
                            onChange={handleChange} 
                            style={styles.input}
                            required
                            onFocus={(e) => e.target.style.borderColor = '#667eea'}
                            onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                        />
                    </div>

                    <button 
                        type="submit" 
                        style={styles.button}
                        onMouseEnter={(e) => {
                            e.target.style.backgroundColor = '#5568d3';
                            e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
                            e.target.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.backgroundColor = '#667eea';
                            e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
                            e.target.style.transform = 'translateY(0)';
                        }}
                    >
                        ✓ Sign In
                    </button>
                </form>

                {message && <p style={styles.message}>{message}</p>}

                <p style={styles.footerText}>
                    Don't have an account? <Link to="/register" style={styles.link}>Sign Up</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;