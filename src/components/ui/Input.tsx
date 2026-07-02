import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = ({ label, error, className = '', ...props }: InputProps) => {
  return (
    <div className="w-full">
      {/* 1. The Label (Small, subtle, and professional) */}
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          {label}
        </label>
      )}

      {/* 2. The Input Box */}
      <input
        className={`
          w-full px-4 py-2.5 bg-white border rounded-md text-slate-900 text-sm transition-all duration-200
          ${error 
            ? 'border-red-500 focus:ring-2 focus:ring-red-200' // Error state
            : 'border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100' // Normal state
          }
          ${props.disabled ? 'bg-slate-50 cursor-not-allowed opacity-60' : 'cursor-text'}
          ${className}
        `}
        {...props}
      />

      {/* 3. The Error Message (Only shows if an error exists) */}
      {error && (
        <p className="mt-1.5 text-xs text-red-600 font-medium">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
