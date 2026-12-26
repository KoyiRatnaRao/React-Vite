import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ValidateEmail } from '../../Validation/EmailValidation';
import ErrorPopup from '../../Popups/Error';
import marketImage from '../../../assets/grocery-market.png';
import './Login.css';

export default function Login() {
     const navigate = useNavigate();
     const [fromData, setFormData] = useState({
        username: '',
        password: ''
     });
     const [loginError, setLoginError] = useState<{ id: number; message: string } | null>(null);

     const handleSubmit = async (e : React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        if (fromData.username && ValidateEmail(fromData.username)) {
           try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: fromData.username,
                    password: fromData.password,
                }),
            });

            if (!response.ok) {
                throw new Error(`Login failed: ${response.status} ${response.statusText}`);
                
            }
            navigate('/home', { state: { loginSuccess: true } });
           } catch (err) {
               console.error('Error during login:', err);
               setLoginError((current) => ({
                   id: (current?.id ?? 0) + 1,
                   message: err instanceof Error ? err.message : 'Login failed. Please try again.',
               }));
           }
        }
     }


    const handleinputChange = (e : React.ChangeEvent<HTMLInputElement>) => {
           const {name, value} = e.target;
           setFormData((current) => ({
               ...current,
               [name]: value
          }))
    }



    return (
        <section
            className="login-page"
            style={{ backgroundImage: `url("${marketImage}")` }}
            aria-label="Sign in"
        >
            {loginError && (
                <ErrorPopup
                    key={loginError.id}
                    props={{
                        iserror: true,
                        errorMessage: loginError.message,
                        backgroundColor: '#f8d7da',
                    }}
                />
            )}
            <div className="login-image-caption" aria-hidden="true">
                <span>FRESH FROM THE MARKET</span>
                <h2>A little closer<br />to the good stuff.</h2>
                <p>Thoughtful picks for your table, every day.</p>
            </div>
            <div className="login-form-panel">
                <Link className="login-home-link" to="/home">← Back to home</Link>
                <p className="login-eyebrow"><span aria-hidden="true" />Member sign in</p>
                <h1 className="login-title">Welcome <span>back.</span></h1>
                <p className="login-description">
                    Sign in for fresh picks and everything you love from your neighborhood store.
                </p>

                <form className="login-form" onSubmit={handleSubmit}>
                    <label className="login-field" htmlFor="login-email">
                        Email address
                        <input
                            id="login-email"
                            type="email"
                            name="username"
                            autoComplete="email"
                            value={fromData.username}
                            placeholder="you@example.com"
                            onChange={handleinputChange}
                            required
                        />
                    </label>
                    <div className="login-field">
                        <div className="login-password-heading">
                            <label htmlFor="login-password">Password</label>
                            <Link to="/forgot-password">Forgot password?</Link>
                        </div>
                        <input
                            id="login-password"
                            type="password"
                            name="password"
                            autoComplete="current-password"
                            value={fromData.password}
                            placeholder="Enter your password"
                            onChange={handleinputChange}
                            required
                        />
                    </div>
                    <button className="login-submit" type="submit">
                        Sign in <span aria-hidden="true">→</span>
                    </button>
                </form>

                <p className="login-register">
                    New to Store? <Link to="/register">Create an account</Link>
                </p>
            </div>
        </section>
    )
}