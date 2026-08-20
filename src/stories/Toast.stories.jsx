import React, { useState } from 'react';
import Toast from '../components/Toast';
import Button from '../components/Button';

export default {
  title: 'Components/Toast',
  component: Toast,
};

export const Success = () => {
  const [showToast, setShowToast] = useState(false);

  return (
    <div>
      <Button onClick={() => setShowToast(true)}>Show Success Toast</Button>
      {showToast && (
        <Toast
          message="Operation completed successfully!"
          type="success"
          onClose={() => setShowToast(false)}
        />
      )}
    </div>
  );
};

export const Error = () => {
  const [showToast, setShowToast] = useState(false);

  return (
    <div>
      <Button onClick={() => setShowToast(true)}>Show Error Toast</Button>
      {showToast && (
        <Toast
          message="Something went wrong. Please try again."
          type="error"
          onClose={() => setShowToast(false)}
        />
      )}
    </div>
  );
};

export const Info = () => {
  const [showToast, setShowToast] = useState(false);

  return (
    <div>
      <Button onClick={() => setShowToast(true)}>Show Info Toast</Button>
      {showToast && (
        <Toast
          message="This is an informational message."
          type="info"
          onClose={() => setShowToast(false)}
        />
      )}
    </div>
  );
};
