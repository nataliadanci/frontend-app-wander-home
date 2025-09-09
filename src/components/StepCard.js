import React, { Component } from 'react';

class StepCard extends Component {
  render() {
    const { icon, step, title } = this.props;

    return (
      <div className="relative flex flex-col items-center text-center border border-gray-300 rounded-2xl p-6 w-[280px] min-h-[220px] shadow-sm">
        {icon && (
          <img
            src={icon}
            alt="Step Icon"
            className="absolute -top-6 left-[-20px] w-10 h-10 object-contain"
          />
        )}

        <span className="text-primaryOrange font-poppins font-bold text-4xl">
          {step}
        </span>

        <h4 className="font-poppins font-semibold text-primaryBlue mt-2 text-lg">
          {title}
        </h4>
      </div>
    );
  }
}

export default StepCard;
