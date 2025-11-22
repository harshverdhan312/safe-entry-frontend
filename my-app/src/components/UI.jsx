// src/components/UI.jsx
import React from 'react';

export const Card = ({ children, title, className = "" }) => (
  <div className={`bg-white p-6 rounded-lg shadow-md border border-gray-100 ${className}`}>
    {title && <h3 className="text-xl font-semibold text-gray-700 mb-4">{title}</h3>}
    {children}
  </div>
);

export const InputGroup = ({ label, type = "text", placeholder, value, onChange }) => (
  <div className="mb-4">
    <label className="block text-gray-600 text-sm font-medium mb-2">{label}</label>
    <input
      type={type}
      placeholder={placeholder}
      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      value={value}
      onChange={onChange}
    />
  </div>
);

export const Button = ({ children, variant = "primary", onClick, className = "" }) => {
  const baseStyle = "w-full py-2 px-4 rounded-md text-white font-medium transition duration-200";
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700",
    success: "bg-green-500 hover:bg-green-600",
    warning: "bg-yellow-500 hover:bg-yellow-600 text-black",
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
};

export const AlertBanner = ({ message }) => (
  <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-6 rounded shadow-sm">
    <p className="font-bold">Complete Your Profile</p>
    <p>{message}</p>
  </div>
);