import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ErrorPopup from '../../Popups/Error';
import { ValidateEmail } from '../../Validation/EmailValidation';
import marketImage from '../../../assets/grocery-market.png';
import '../Login/Login.css';
import './Register.css';

type RegistrationData = {
    firstName: string;
    email: string;
    password: string;
    confirmPassword: string;
};

export default function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState<RegistrationData>({
        firstName: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [validationError, setValidationError] = useState('');
    const [requestError, setRequestError] = useState<{ id: number; message: string } | null>(null);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormData((current) => ({ ...current, [name]: value }));
        setValidationError('');
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!formData.firstName.trim()) {
            setValidationError('Please enter your first name.');
            return;
        }

        if (!ValidateEmail(formData.email)) {
            setValidationError('Please enter a valid email address.');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setValidationError('Your passwords do not match.');
            return;
        }

        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    firstName: formData.firstName.trim(),
                    email: formData.email,
                    password: formData.password,
                }),
            });

            if (!response.ok) {
                throw new Error(`Registration failed: ${response.status} ${response.statusText}`);
            }

            navigate('/');
        } catch (error) {
            console.error('Error during registration:', error);
            setRequestError((current) => ({
                id: (current?.id ?? 0) + 1,
                message: error instanceof Error ? error.message : 'Registration failed. Please try again.',
            }));
        }
    };

    return (
        <section
            className="login-page register-page"
            style={{ backgroundImage: `url("${marketImage}")` }}
            aria-label="Create an account"
        >
            {requestError && (
                <ErrorPopup
                    key={requestError.id}
                    props={{
                        iserror: true,
                        errorMessage: requestError.message,
                        backgroundColor: '#f8d7da',
                    }}
                />
            )}
            <div className="login-image-caption" aria-hidden="true">
                <span>FRESH FROM THE MARKET</span>
                <h2>A little closer<br />to the good stuff.</h2>
                <p>Thoughtful picks for your table, every day.</p>
            </div>
            <div className="login-form-panel register-form-panel">
                <Link className="login-home-link" to="/home">← Back to home</Link>
                <p className="login-eyebrow"><span aria-hidden="true" />Join the neighborhood</p>
                <h1 className="login-title">Make it <span>yours.</span></h1>
                <p className="login-description">
                    Create an account for fresh picks and everything you love from your neighborhood store.
                </p>

                <form className="login-form" onSubmit={handleSubmit}>
                    <label className="login-field" htmlFor="register-first-name">
                        First name
                        <input
                            id="register-first-name"
                            type="text"
                            name="firstName"
                            autoComplete="given-name"
                            value={formData.firstName}
                            placeholder="Your first name"
                            onChange={handleInputChange}
                            required
                        />
                    </label>
                    <label className="login-field" htmlFor="register-email">
                        Email address
                        <input
                            id="register-email"
                            type="email"
                            name="email"
                            autoComplete="email"
                            value={formData.email}
                            placeholder="you@example.com"
                            onChange={handleInputChange}
                            required
                        />
                    </label>
                    <label className="login-field" htmlFor="register-password">
                        Password
                        <input
                            id="register-password"
                            type="password"
                            name="password"
                            autoComplete="new-password"
                            value={formData.password}
                            placeholder="Create a password"
                            onChange={handleInputChange}
                            required
                        />
                    </label>
                    <label className="login-field" htmlFor="register-confirm-password">
                        Confirm password
                        <input
                            id="register-confirm-password"
                            type="password"
                            name="confirmPassword"
                            autoComplete="new-password"
                            value={formData.confirmPassword}
                            placeholder="Enter your password again"
                            onChange={handleInputChange}
                            required
                        />
                    </label>
                    {validationError && (
                        <p className="register-validation-error" role="alert">{validationError}</p>
                    )}
                    <button className="login-submit" type="submit">
                        Create account <span aria-hidden="true">→</span>
                    </button>
                </form>

                <p className="login-register">
                    Already a member? <Link to="/">Sign in</Link>
                </p>
            </div>
        </section>
    );
}