// src/pages/AdminDashboard.jsx
import React from 'react';
import { Card, InputGroup, Button } from '../components/UI';

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
          <div className="text-right">
            <p className="text-gray-600">Welcome, PSIT Kanpur!</p>
            <p className="text-gray-400 text-sm">ID: 25017612</p>
          </div>
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Create User */}
          <Card title="Create Regular User">
            <InputGroup label="Full Name" />
            <InputGroup label="Password" type="password" />
            <Button>Create User</Button>
          </Card>

          {/* Create Guard */}
          <Card title="Create Guard">
            <InputGroup label="Full Name" />
            <InputGroup label="Password" type="password" />
            <Button>Create Guard</Button>
          </Card>

          {/* Update Profile */}
          <Card title="Update Your Profile">
            <InputGroup label="New Name" />
            <InputGroup label="New Email" type="email" />
            <Button variant="success">Update Profile</Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;