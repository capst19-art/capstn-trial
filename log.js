// AdminLogin.tsx
import React, { useState } from 'react';

const AdminLogin: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMessage('');
        setIsLoading(true);

        // Mock authentication logic with delay
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call

        if (email === 'admin@resort.com' && password === 'admin123') {
            setMessage('Login successful! Redirecting...');
            // In a real app: navigate('/dashboard') using React Router
        } else {
            setMessage('Invalid credentials. Please try again.');
        }
        setIsLoading(false);
    };

    const isValidEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const getMessageStyle = () => {
        if (message.includes('successful')) return { color: 'green', fontWeight: 'bold' };
        if (message.includes('Invalid')) return { color: 'red', fontWeight: 'bold' };
        return {};
    };

    return (
        <div style={{ maxWidth: '400px', margin: '0 auto', padding: '20px' }}>
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <h2>Admin Login</h2>

                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
                />

                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                    style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
                />

                <button
                    type="submit"
                    disabled={isLoading || !isValidEmail(email)}
                    style={{
                        padding: '10px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: isLoading ? 'not-allowed' : 'pointer',
                        opacity: isLoading ? 0.7 : 1
                    }}
                >
                    {isLoading ? 'Logging in...' : 'Login'}
                </button>

                {message && (
                    <div
                        role="alert"
                        style={{
                            padding: '10px',
                            borderRadius: '4px',
                            backgroundColor: '#f8f9fa',
                            ...getMessageStyle()
                        }}
                    >
                        {message}
                    </div>
                )}
            </form>
        </div>
    );
};

export default AdminLogin;