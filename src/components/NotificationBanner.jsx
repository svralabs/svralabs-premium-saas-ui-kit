import React from 'react';

const NotificationBanner = ({
  type = 'info',
  message,
  onClose,
  className = '',
  ...props
}) => {
  const typeClasses = {
    info: 'bg-blue-50 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    success: 'bg-green-50 text-green-800 dark:bg-green-900 dark:text-green-200',
    warning: 'bg-yellow-50 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    error: 'bg-red-50 text-red-800 dark:bg-red-900 dark:text-red-200',
  };

  return (
    <div className={`rounded-md p-4 ${typeClasses[type]} ${className}`} role="alert" {...props}>
      <div className="flex">
        <div className="flex-shrink-0">
          {type === 'info' && <span className="material-symbols-outlined">info</span>}
          {type === 'success' && <span className="material-symbols-outlined">check_circle</span>}
          {type === 'warning' && <span className="material-symbols-outlined">warning</span>}
          {type === 'error' && <span className="material-symbols-outlined">error</span>}
        </div>
        <div className="ml-3">
          <p className="text-sm font-medium">{message}</p>
        </div>
        {onClose && (
          <div className="ml-auto pl-3">
            <div className="-mx-1.5 -my-1.5">
              <button
                onClick={onClose}
                className="inline-flex rounded-md p-1.5 text-blue-500 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 dark:text-blue-200 dark:hover:bg-blue-800"
                aria-label="Dismiss"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationBanner;
