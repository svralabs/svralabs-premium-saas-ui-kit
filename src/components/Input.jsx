import React from 'react';

const Input = ({
  type = 'text',
  placeholder = '',
  value,
  onChange,
  disabled = false,
  className = '',
}) => {
  const baseClasses = 'w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200';
  const stateClasses = disabled
    ? 'bg-gray-100 border-gray-300 text-gray-500 cursor-not-allowed'
    : 'bg-white border-gray-300 text-gray-900 hover:border-gray-400 focus:border-blue-500';

  const inputClasses = `${baseClasses} ${stateClasses} ${className}`;

  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      className={inputClasses}
    />
  );
};

export default Input;
