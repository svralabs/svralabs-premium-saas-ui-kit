import React from 'react';

const Card = ({
  children,
  className = '',
  hoverable = false,
  shadow = 'medium',
}) => {
  const baseClasses = 'bg-white rounded-lg overflow-hidden';
  const hoverClasses = hoverable ? 'hover:shadow-lg transition-shadow duration-200' : '';
  const shadowClasses = {
    none: '',
    small: 'shadow-sm',
    medium: 'shadow-md',
    large: 'shadow-lg',
  };

  const cardClasses = `${baseClasses} ${hoverClasses} ${shadowClasses[shadow]} ${className}`;

  return (
    <div className={cardClasses}>
      {children}
    </div>
  );
};

export default Card;
