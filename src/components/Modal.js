import React, { Component } from "react";

class Modal extends Component {
  render() {
    const { isOpen, onClose, children } = this.props;

    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div
          className="absolute inset-0 bg-[#1E1E1E] opacity-75"
          onClick={onClose}
        />
        <div className="relative bg-white rounded-2xl px-10 py-8 w-[90%] max-w-md z-50 shadow-xl">
          {children}
        </div>
      </div>
    );
  }
}

export default Modal;
