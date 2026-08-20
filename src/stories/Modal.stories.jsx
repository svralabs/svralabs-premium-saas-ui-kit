import React, { useState } from 'react';
import Modal from '../components/Modal';
import Button from '../components/Button';

export default {
  title: 'Components/Modal',
  component: Modal,
};

export const Default = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <h3 className="text-lg font-medium mb-4">Modal Title</h3>
        <p className="text-gray-600 mb-6">This is a sample modal content. You can put any content here.</p>
        <div className="flex justify-end gap-2">
          <Button color="secondary" onClick={() => setIsOpen(false)}>Cancel</Button>
          <Button onClick={() => setIsOpen(false)}>Confirm</Button>
        </div>
      </Modal>
    </div>
  );
};
