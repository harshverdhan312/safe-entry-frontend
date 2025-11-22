// src/pages/GuardDashboard.jsx
import React from 'react';
import { Card, InputGroup, Button, AlertBanner } from '../components/UI';
import { ScanLine, Smartphone } from 'lucide-react'; // Install lucide-react for icons

const GuardDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Guard Dashboard</h1>
          <div className="text-right">
            <p className="text-gray-600">Welcome, kullu!</p>
            <p className="text-gray-400 text-sm">ID: 25036269</p>
          </div>
        </div>

        <AlertBanner message="Please update your profile with your contact number to continue." />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Scan Section */}
          <Card title="Scan Visitor QR Code">
            <div className="border-2 border-dashed border-gray-300 rounded-lg h-48 flex flex-col items-center justify-center mb-4 bg-gray-50">
              <Smartphone className="w-12 h-12 text-gray-400 mb-2" />
              <button className="text-sm border border-gray-300 px-3 py-1 rounded hover:bg-gray-100">
                Start Scanning
              </button>
              <p className="text-xs text-blue-600 mt-2 cursor-pointer underline">Scan an Image File</p>
            </div>
            
            <div className="mb-2">
              <label className="text-sm font-medium text-gray-600">QR Code ID:</label>
              <input className="w-full border p-2 rounded mt-1" placeholder="Enter QR ID manually" />
            </div>
            <Button>Submit Scan</Button>
          </Card>

          {/* Profile Section */}
          <Card title="Update Your Profile">
            <InputGroup label="New Name" />
            <InputGroup label="New Contact Number" />
            <Button variant="success">Update Profile</Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default GuardDashboard;