import React, { useState } from 'react';

const AlertModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const show = (msg) => {
    setMessage(msg);
    setIsOpen(true);
  };

  const hide = () => {
    setIsOpen(false);
    setMessage('');
  };

  if (!isOpen) {
    return null; // Render nothing if the modal is not open
  }

  return (
    <div className="modal">
      <div className="modal-content">
        <p>{message}</p>
        <button onClick={hide}>Close</button>
      </div>
    </div>
  );
};

export default AlertModal;