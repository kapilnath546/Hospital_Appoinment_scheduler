import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Dashboard() {
    const [user, setUser] = useState(null);
    const [doctors, setDoctors] = useState([]);
    const [patients, setPatients] = useState([]);
    const [appointments, setAppointments] = useState([]); 
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [bookingDate, setBookingDate] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            navigate('/login');
        } else {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);

            if (parsedUser.role === 'PATIENT') {
                fetchDoctors();
                fetchPatientAppointments(parsedUser.id);
            } 
            else if (parsedUser.role === 'DOCTOR') {
                fetchDoctorSchedule(parsedUser.id);
            }
            else if (parsedUser.role === 'ADMIN') {
                fetchAdminData();
            }
        }
    }, [navigate]);

    // --- API CALLS ---
    const fetchDoctors = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/doctors');
            setDoctors(response.data);
        } catch (error) { console.error(error); }
    };

    const fetchPatientAppointments = async (patientId) => {
        try {
            const response = await axios.get(`http://localhost:8080/api/appointments/my-appointments/${patientId}`);
            setAppointments(response.data);
        } catch (error) { console.error(error); }
    };

    const fetchDoctorSchedule = async (userId) => {
        try {
            const allDoctors = await axios.get('http://localhost:8080/api/doctors');
            const myProfile = allDoctors.data.find(d => d.user.id === userId);
            if (myProfile) {
                const response = await axios.get(`http://localhost:8080/api/appointments/doctor-appointments/${myProfile.id}`);
                setAppointments(response.data);
            }
        } catch (error) { console.error(error); }
    };

    const fetchAdminData = async () => {
        try {
            const docs = await axios.get('http://localhost:8080/api/doctors');
            setDoctors(docs.data);
            const pats = await axios.get('http://localhost:8080/api/auth/patients');
            setPatients(pats.data);
            const appts = await axios.get('http://localhost:8080/api/appointments/all');
            setAppointments(appts.data);
        } catch (error) { console.error("Error fetching admin data", error); }
    }

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    const handleCancel = async (appointmentId) => {
        if (window.confirm("Are you sure you want to cancel this appointment?")) {
            try {
                await axios.delete(`http://localhost:8080/api/appointments/cancel/${appointmentId}`);
                alert("Appointment Cancelled");
                
                // Refresh Logic
                if (user.role === 'PATIENT') fetchPatientAppointments(user.id);
                if (user.role === 'DOCTOR') fetchDoctorSchedule(user.id); 
                if (user.role === 'ADMIN') fetchAdminData();
            } catch (error) {
                alert("Failed to cancel");
            }
        }
    };

    const confirmBooking = async () => {
        if (!bookingDate) { alert("Select a date!"); return; }
        try {
            const payload = { patientId: user.id, doctorId: selectedDoctor.id, dateTime: bookingDate + ":00" };
            await axios.post('http://localhost:8080/api/appointments/book', payload);
            alert("✅ Booked Successfully!");
            setSelectedDoctor(null);
            fetchPatientAppointments(user.id);
        } catch (error) { 
            alert("❌ Booking Failed: " + (error.response?.data || "Server Error")); 
        }
    };

    // --- STYLES ---
    const styles = {
        container: { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', overflowY: 'auto', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", backgroundColor: '#f8f9fa', paddingBottom: '40px' },
        navbar: { background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '15px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 4px 15px rgba(118, 75, 162, 0.3)', position: 'sticky', top: 0, zIndex: 100 },
        navTitle: { margin: 0, fontSize: '24px', fontWeight: '700', letterSpacing: '-0.5px' },
        logoutBtn: { backgroundColor: 'rgba(255,255,255,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.4)', padding: '8px 18px', borderRadius: '20px', cursor: 'pointer', fontWeight: '600', fontSize: '14px', transition: 'all 0.3s ease' },
        mainContent: { maxWidth: '1200px', margin: '40px auto', padding: '0 20px' },
        card: { backgroundColor: 'white', borderRadius: '15px', padding: '25px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', textAlign: 'center', transition: 'all 0.3s ease', border: '1px solid #f0f0f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' },
        sectionTitle: { fontSize: '22px', fontWeight: '700', color: '#2d3748', marginBottom: '25px', borderLeft: '5px solid #667eea', paddingLeft: '15px' },
        tableContainer: { boxShadow: '0 10px 30px rgba(0,0,0,0.05)', borderRadius: '15px', overflow: 'hidden', backgroundColor: 'white' },
        table: { width: '100%', borderCollapse: 'collapse', backgroundColor: 'white' },
        th: { backgroundColor: '#f1f5f9', color: '#4a5568', padding: '18px', textAlign: 'left', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.8px', fontWeight: '700' },
        td: { padding: '18px', borderBottom: '1px solid #edf2f7', color: '#4a5568', fontSize: '15px' },
        bookBtn: { width: '100%', padding: '12px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer', marginTop: '15px', boxShadow: '0 4px 10px rgba(102, 126, 234, 0.3)', transition: 'all 0.3s ease' },
        cancelBtn: { backgroundColor: '#fff5f5', color: '#e53e3e', border: '1px solid #feb2b2', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '600', transition: 'all 0.2s' },
        modal: { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' },
        modalContent: { background: 'white', padding: '40px', borderRadius: '20px', width: '90%', maxWidth: '400px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }
    };

    if (!user) return <div style={{display:'flex', justifyContent:'center', alignItems:'center', height:'100vh', color: '#667eea', fontWeight:'bold', fontSize: '20px'}}>Loading ApexHealth...</div>;

    return (
        <div style={styles.container}>
            <div style={styles.navbar}>
                <h2 style={styles.navTitle}>🏥 360 Health Care {user.role === 'ADMIN' ? '<ADMIN>' : ''}</h2>
                <div style={{display: 'flex', gap: '20px', alignItems: 'center'}}>
                    <span>Welcome, <strong>{user.name}</strong></span>
                    <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
                </div>
            </div>

            <div style={styles.mainContent}>
                
                {/* PATIENT VIEW */}
                {user.role === 'PATIENT' && (
                    <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '30px' }}>
                        <div>
                            <h3 style={styles.sectionTitle}>Find a Specialist</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '25px' }}>
                                {doctors.map(doc => (
                                    <div key={doc.id} style={styles.card} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 20px 30px rgba(0,0,0,0.1)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.05)'; }}>
                                        <div>
                                            <div style={{width:'60px', height:'60px', borderRadius:'50%', background:'#f0f4ff', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 15px', fontSize:'24px'}}>👨‍⚕️</div>
                                            <h4 style={{margin:'0 0 5px 0', fontSize:'18px', color:'#2d3748', fontWeight:'700'}}>{doc.user.name}</h4>
                                            <span style={{background:'#e0e7ff', color:'#4338ca', padding:'4px 10px', borderRadius:'12px', fontSize:'12px', fontWeight:'700'}}>{doc.specialization}</span>
                                        </div>
                                        <div style={{marginTop: '15px'}}>
                                            <div style={{color:'#718096', fontSize:'14px', marginBottom:'5px'}}>Consultation Fee</div>
                                            {/* CHANGED TO RUPEE HERE */}
                                            <div style={{fontSize:'20px', color:'#2d3748', fontWeight:'800'}}>₹{doc.consultation_fee}</div>
                                            <button onClick={() => {setSelectedDoctor(doc); setBookingDate('')}} style={styles.bookBtn}>Book Appointment</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 style={styles.sectionTitle}>My Schedule</h3>
                            <div style={{background:'white', padding:'20px', borderRadius:'15px', boxShadow:'0 10px 25px rgba(0,0,0,0.05)', minHeight: '300px'}}>
                                {appointments.length === 0 ? <p style={{color:'#a0aec0', fontStyle:'italic', textAlign:'center', marginTop: '50px'}}>No upcoming visits.</p> : (
                                    appointments.map(appt => (
                                        <div key={appt.id} style={{borderLeft:'4px solid #667eea', background:'#f8fafc', padding:'15px', marginBottom:'15px', borderRadius:'0 8px 8px 0'}}>
                                            <strong style={{color:'#2d3748', display:'block', fontSize:'16px'}}>{appt.doctor.user.name}</strong>
                                            <div style={{fontSize:'13px', color:'#667eea', fontWeight:'600', marginBottom:'5px'}}>{appt.doctor.specialization}</div>
                                            <span style={{fontSize:'13px', color:'#718096'}}>📅 {new Date(appt.appointmentDate).toLocaleString()}</span>
                                            <div style={{marginTop:'10px', textAlign:'right'}}>
                                                <button onClick={() => handleCancel(appt.id)} style={styles.cancelBtn}>Cancel</button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* DOCTOR VIEW */}
                {user.role === 'DOCTOR' && (
                    <div>
                        <h3 style={styles.sectionTitle}>Patient Appointments</h3>
                        <div style={styles.tableContainer}>
                            <table style={styles.table}>
                                <thead><tr><th style={styles.th}>Date & Time</th><th style={styles.th}>Patient Name</th><th style={styles.th}>Contact Email</th><th style={styles.th}>Status</th><th style={styles.th}>Action</th></tr></thead>
                                <tbody>
                                    {appointments.map(appt => (
                                        <tr key={appt.id}>
                                            <td style={styles.td}>📅 {new Date(appt.appointmentDate).toLocaleString()}</td>
                                            <td style={styles.td}><strong style={{color:'#2d3748'}}>{appt.patient.name}</strong></td>
                                            <td style={styles.td}>{appt.patient.email}</td>
                                            <td style={styles.td}><span style={{background:'#def7ec', color:'#03543f', padding:'5px 10px', borderRadius:'10px', fontSize:'12px', fontWeight:'700'}}>{appt.status}</span></td>
                                            <td style={styles.td}><button onClick={() => handleCancel(appt.id)} style={styles.cancelBtn}>Cancel</button></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {appointments.length === 0 && <p style={{textAlign:'center', padding:'30px', color:'#a0aec0'}}>No appointments found.</p>}
                        </div>
                    </div>
                )}

                {/* ADMIN VIEW */}
                {user.role === 'ADMIN' && (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
                        <div>
                            <h3 style={styles.sectionTitle}>Doctors ({doctors.length})</h3>
                            <div style={styles.tableContainer}>
                                <table style={styles.table}>
                                    <thead><tr><th style={styles.th}>Name</th><th style={styles.th}>Spec.</th><th style={styles.th}>Fee</th></tr></thead>
                                    <tbody>
                                        {doctors.map(d => (
                                            /* CHANGED TO RUPEE HERE */
                                            <tr key={d.id}><td style={styles.td}><strong>{d.user.name}</strong></td><td style={styles.td}>{d.specialization}</td><td style={styles.td}>₹{d.consultation_fee}</td></tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div>
                            <h3 style={styles.sectionTitle}>Patients ({patients.length})</h3>
                            <div style={styles.tableContainer}>
                                <table style={styles.table}>
                                    <thead><tr><th style={styles.th}>ID</th><th style={styles.th}>Name</th><th style={styles.th}>Email</th></tr></thead>
                                    <tbody>
                                        {patients.map(p => (
                                            <tr key={p.id}><td style={styles.td}>#{p.id}</td><td style={styles.td}><strong>{p.name}</strong></td><td style={styles.td}>{p.email}</td></tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div style={{ gridColumn: '1 / span 2', marginTop: '20px' }}>
                            <h3 style={styles.sectionTitle}>Master Appointment List ({appointments.length})</h3>
                            <div style={styles.tableContainer}>
                                <table style={styles.table}>
                                    <thead><tr><th style={styles.th}>ID</th><th style={styles.th}>Date</th><th style={styles.th}>Doctor</th><th style={styles.th}>Patient</th><th style={styles.th}>Action</th></tr></thead>
                                    <tbody>
                                        {appointments.map(appt => (
                                            <tr key={appt.id}>
                                                <td style={styles.td}>#{appt.id}</td>
                                                <td style={styles.td}>{new Date(appt.appointmentDate).toLocaleString()}</td>
                                                <td style={styles.td}>{appt.doctor.user.name}</td>
                                                <td style={styles.td}>{appt.patient.name}</td>
                                                <td style={styles.td}><button onClick={() => handleCancel(appt.id)} style={styles.cancelBtn}>Remove</button></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Modal */}
            {selectedDoctor && (
                <div style={styles.modal}>
                    <div style={styles.modalContent}>
                        <h3 style={{marginTop:0, color:'#2d3748', fontSize:'24px', fontWeight:'800'}}>Book Appointment</h3>
                        <p style={{color:'#718096', marginBottom:'20px'}}>with <strong style={{color:'#667eea'}}>{selectedDoctor.user.name}</strong></p>
                        
                        <label style={{display:'block', marginBottom:'8px', color:'#4a5568', fontWeight:'700', fontSize:'14px'}}>Select Date & Time</label>
                        
                        {/* FIX: Force white background and dark text */}
                        <input 
                            type="datetime-local" 
                            onChange={e => setBookingDate(e.target.value)} 
                            style={{
                                width:'100%', 
                                padding:'14px', 
                                border:'2px solid #e2e8f0', 
                                borderRadius:'10px', 
                                outline:'none', 
                                boxSizing:'border-box', 
                                fontSize:'16px', 
                                color:'#2d3748',
                                backgroundColor: 'white' // Force white background
                            }} 
                            onFocus={(e) => e.target.style.borderColor = '#667eea'} 
                            onBlur={(e) => e.target.style.borderColor = '#e2e8f0'} 
                        />
                        
                        <div style={{marginTop:'25px', display:'flex', gap:'15px'}}>
                            <button onClick={confirmBooking} style={{...styles.bookBtn, marginTop:0, flex:1}}>Confirm</button>
                            <button onClick={() => setSelectedDoctor(null)} style={{...styles.bookBtn, marginTop:0, flex:1, background:'#f7fafc', color:'#4a5568', border:'1px solid #e2e8f0', boxShadow:'none'}}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Dashboard;