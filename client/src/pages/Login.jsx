
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Form, Field } from '../components/Form.jsx';

export default function Login() {
  const [isNew, setNew] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();
  const go = useNavigate();

  return (
    <section className="container py-5">
      <div className="row justify-content-center align-items-center">
        <div className="col-12 col-sm-10 col-md-7 col-lg-5 col-xl-4">

          <div className="card border-0 shadow-lg rounded-4 overflow-hidden">

            {/* Header */}
            <div className="bg-success text-white text-center p-4">
              <div className="bg-white bg-opacity-25 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                style={{ width: '65px', height: '65px' }}>
                <i className="bi bi-person-circle fs-1"></i>
              </div>

              <h2 className="fw-bold mb-2">
                {isNew ? 'Create Account' : 'Welcome Back'}
              </h2>

              <p className="mb-0 text-white-50">
                {isNew
                  ? 'Join your community and make a difference.'
                  : 'Log in to continue to Jan Chetna.'}
              </p>
            </div>

            {/* Form */}
            <div className="card-body p-4 p-md-5">

              <Form
                button={isNew ? 'Create Account' : 'Log In'}
                onSend={async (d) => {
                  login(
                    await api(`/auth/${isNew ? 'register' : 'login'}`, 'POST', d)
                  );
                  go('/');
                }}
              >

                {isNew && (
                  <Field
                    name="name"
                    label="Full Name"
                    placeholder="Enter your full name"
                    max={60}
                  />
                )}

                <Field
                  name="email"
                  label="Email Address"
                  type="email"
                  placeholder="name@example.com"
                  max={120}
                />

                {/* Password */}
                <div className="mb-4">
                  <label htmlFor="password" className="form-label fw-semibold">
                    Password <span className="text-danger">*</span>
                  </label>

                  <div className="input-group">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      className="form-control rounded-start-3"
                      placeholder="Enter your password"
                      minLength={8}
                      maxLength={72}
                      required
                    />

                    <button
                      type="button"
                      className="btn btn-outline-secondary rounded-end-3"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                    </button>
                  </div>
                </div>

              </Form>

              <div className="text-center mt-4">
                <p className="text-secondary mb-2">
                  {isNew
                    ? 'Already have an account?'
                    : "Don't have an account yet?"}
                </p>

                <button
                  type="button"
                  className="btn btn-link text-success fw-semibold text-decoration-none p-0"
                  onClick={() => {
                    setNew(!isNew);
                    setShowPassword(false);
                  }}
                >
                  {isNew ? 'Log in instead' : 'Create a new account'}
                </button>
              </div>

            </div>
          </div>

          {/* Footer note */}
          <p className="text-center text-secondary small mt-4">
            <i className="bi bi-shield-lock text-success me-1"></i>
            Your account helps you participate in your community.
          </p>

        </div>
      </div>
    </section>
  );
}
