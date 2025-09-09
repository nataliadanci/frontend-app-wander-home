import React, { Component } from 'react';

class Button extends Component {
  render() {
    const { children, onClick, className = '' } = this.props;

    return (
      <button
        onClick={onClick}
        className={`bg-primaryBlue font-poppins font-semibold text-white px-4 py-2 rounded-full shadow transition duration-200 ${className}`}
      >
        {children}
      </button>
    );
  }
}

export default Button;
