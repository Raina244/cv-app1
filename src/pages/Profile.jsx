import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

function Profile() {
    const { user, updateProfile } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                password: ''
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const updates = {
            name: formData.name,
            email: formData.email
        };
        if (formData.password) {
            updates.password = formData.password;
        }

        const result = updateProfile(updates);
        if (result.success) {
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
            setFormData(prev => ({ ...prev, password: '' }));
        } else {
            setMessage({ type: 'error', text: result.error });
        }
    };

    if (!user) return <div className="auth-container">Please login to view profile.</div>;

    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h2>My Profile</h2>
                {message.text && (
                    <div style={{
                        color: message.type === 'success' ? '#2ecc71' : '#ff4444',
                        marginBottom: '1rem',
                        textAlign: 'center'
                    }}>
                        {message.text}
                    </div>
                )}

                <div className="form-group">
                    <label>Full Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>New Password (leave blank to keep current)</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter new password"
                    />
                </div>

                <button type="submit" className="btn-submit">Save Changes</button>
            </form>
        </div>
    );
}

export default Profile;
