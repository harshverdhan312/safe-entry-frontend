// src/pages/UserDashboard.jsx
import React from 'react';
import { Card, InputGroup, Button, AlertBanner } from '../components/UI';

const UserDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Your Dashboard</h1>
          <div className="text-right">
            <p className="text-gray-600">Welcome, MeetKats!</p>
            <p className="text-gray-400 text-sm">ID: 25022523</p>
          </div>
        </div>

        <AlertBanner message="Please update your profile with your contact number and place to continue." />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card title="Create a New QR Code">
             <div className="h-full flex flex-col justify-center">
                <Button>Generate QR Code</Button>
             </div>
          </Card>

          <Card title="Total Visitors Scanned" className="text-center flex flex-col justify-center items-center">
             <span className="text-5xl font-bold text-gray-700">0</span>
          </Card>

          <Card title="Your QR Code">
            <p className="text-gray-500 text-sm">Your new QR code will be displayed here for download.</p>
            <div className="h-32 bg-gray-100 mt-4 rounded flex items-center justify-center text-gray-400 text-xs">
                [QR Placeholder]
            </div>
          </Card>
        </div>

        <div className="max-w-md">
            <Card title="Update Your Profile">
                <InputGroup label="New Name" />
                <InputGroup label="Contact Number" />
                <InputGroup label="Place / Address" />
                <Button variant="success">Update Profile</Button>
            </Card>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;