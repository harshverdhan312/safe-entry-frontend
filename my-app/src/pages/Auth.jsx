// src/pages/Auth.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, InputGroup, Button } from '../components/UI';

export const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('Regular User');

  const handleLogin = () => {
    // Mock login logic
    if(role === 'Admin') navigate('/dashboard/admin');
    else if(role === 'Guard') navigate('/dashboard/guard');
    else navigate('/dashboard/user');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md">
        <Card title="Login to Your Account">
          <InputGroup label="User ID" placeholder="Enter User ID" />
          <InputGroup label="Password" type="password" placeholder="Enter Password" />
          
          <div className="mb-6">
            <label className="block text-gray-600 text-sm font-medium mb-2">I am a:</label>
            <select 
              className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option>Regular User</option>
              <option>Guard</option>
              <option>Admin</option>
            </select>
          </div>

          <Button onClick={handleLogin}>Login</Button>
          <div className="mt-4 text-center text-sm">
            <span className="text-gray-600">New user? </span>
            <Link to="/signup" className="text-blue-600 hover:underline">Create an account</Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export const AdminSignup = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md">
        <Card title="Admin Registration">
          <InputGroup label="Full Name" />
          <InputGroup label="Email" type="email" />
          <InputGroup label="Password" type="password" />
          <Button onClick={() => alert("Registered!")}>Register Admin</Button>
          
          <div className="mt-4 text-center text-sm">
            <span className="text-gray-600">Already have an account? </span>
            <Link to="/" className="text-blue-600 hover:underline">Login here</Link>
          </div>
        </Card>
      </div>
    </div>
  );
};