import { useState, useContext } from 'react';
import type { FormEvent } from 'react';
import AuthContext from '../context/AuthContext';

export function LoginForm() {
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [loginOpen, setLoginOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const authContext = useContext(AuthContext);

    if (!authContext) {
        return null;
    }

    const { user, login, logout } = authContext;

    if (user) {
        return (
            <div className="user-bar">
                <span className="user-name">{user.Name}</span>
                <button type="button" onClick={logout}>
                    Logout
                </button>
            </div>
        );
    }

    const closeForm = () => {
        setLoginOpen(false);
        setName('');
        setPassword('');
        setError(null);
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setIsSubmitting(true);

        try {
            await login(name.trim(), password);
            closeForm();
        } catch {
            setError('Wrong user name or password');
            setPassword('');
        } finally {
            setIsSubmitting(false);
        }
    };

    return loginOpen ? (
        <form className="login-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Name"
                aria-label="Name"
                autoComplete="username"
                autoFocus
                required
                disabled={isSubmitting}
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <input
                type="password"
                placeholder="Password"
                aria-label="Password"
                autoComplete="current-password"
                required
                disabled={isSubmitting}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <div className="login-actions">
                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Logging in...' : 'Login'}
                </button>
                <button type="button" onClick={closeForm} disabled={isSubmitting}>
                    Cancel
                </button>
            </div>
            {error && (
                <p className="login-error" role="alert">
                    {error}
                </p>
            )}
        </form>
    ) : (
        <div>
            <button type="button" onClick={() => setLoginOpen(true)}>
                Login
            </button>
        </div>
    );
}