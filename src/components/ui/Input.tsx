import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, className = '', ...props }) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      {label && <label className="text-gray-300 text-sm font-medium">{label}</label>}
      <input 
        className={`input-standard ${className}`}
        {...props}
      />
    </div>
  );
};
