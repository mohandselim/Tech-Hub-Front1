import React from 'react';

const Login = () => {
  return (
    <div className="container my-5">
      <div className="mt-5 row justify-content-center">
        <div className="mt-5 col-md-5">
          <div className="mt-5 card shadow-sm border-0">
            <div className="card-body p-4">
              <h3 className="text-center mb-4">Login to Techno Hub</h3>
              <form>
                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input type="email" className="form-control" placeholder="name@example.com" required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input type="password" className="form-control" placeholder="Your Password" required />
                </div>
                <div className="mb-3 form-check">
                  <input type="checkbox" className="form-check-all" id="rememberMe" />
                  <label className="form-check-label ms-2" htmlFor="rememberMe">Remember Me</label>
                </div>
                <button type="submit" className="btn btn-primary w-100 py-2">Sign In</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;