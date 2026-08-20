import React from 'react';

const Card = ({
  children,
  className = '',
  ...props
}) => {
  const baseClasses = 'bg-white rounded-lg shadow-md overflow-hidden dark:bg-gray-800';

  return (
    <div className={`${baseClasses} ${className}`} {...props}>
      {children}
    </div>
  );
};

export default Card;
