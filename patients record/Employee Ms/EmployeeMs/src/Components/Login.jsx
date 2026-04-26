// Login.jsx
import React, { useState } from 'react';
import './style.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [values, setValues] = useState({
        email: '',
        password: ''
    });

    const [isTermsAgreed, setIsTermsAgreed] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    axios.defaults.withCredentials = true;

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!isTermsAgreed) {
            setError("Please agree to the terms and conditions.");
            return;
        }

        // Your login logic here
        axios.post('http://localhost:3000/auth/adminLogin', values)
            .then(result => {
                if (result.data.loginStatus) {
                    localStorage.setItem("valid", true);
                    navigate('/dashboard');
                } else {
                    setError(result.data.Error);
                }
            })
            .catch(err => console.log(err));
    };

    const handleTermsClick = () => {
        // Navigate to the instructions page
        navigate('/instructions');
    };

    return (
        <div className='d-flex justify-content-center align-items-center vh-100 loginPage'>
            <div className='p-3 rounded w-25 border loginForm'>
                <div className='text-warning'>
                    {error && error}
                </div>
                <h2 >Login Page</h2>
                <form onSubmit={handleSubmit}>
                    <div className='mb-3'>
                        <label htmlFor="email"><strong>Email:</strong></label>
                        <input type="text" id="email" name="email" autoComplete='off' className="form-control rounded-0" placeholder='Enter Email' onChange={(e) => setValues({ ...values, email: e.target.value })} />
                    </div>
                    <div className='mb-3'>
                        <label htmlFor="password"><strong>Password:</strong></label>
                        <input type="password" id="password" name="password" className="form-control rounded-0" placeholder='Enter Password' onChange={(e) => setValues({ ...values, password: e.target.value })} />
                    </div>
                    <div className='mb-1'>
                        <input type="checkbox" name="tick" id="tick" className='me-2' onChange={() => setIsTermsAgreed(!isTermsAgreed)} />
                        <label htmlFor="tick" onClick={handleTermsClick} style={{ cursor: 'pointer' }}><strong>You agree with terms & conditions</strong></label>
                    </div>
                    <br />
                    <button className={`btn btn-success w-100 rounded-0 mb-2 ${!isTermsAgreed ? 'disabled' : ''}`} disabled={!isTermsAgreed}>Log in</button>
                </form>
            </div>
        </div>
    );
};

export default Login;
