import React, { Component } from 'react';

class ExchangeCard extends Component {
  render() {
    const { title, description, isRight } = this.props;

    return (
      <div className="flex-1 py-10">
        <h3 className="text-primaryBlue font-poppins font-bold text-xl mb-8 text-center">
          {title}
        </h3>
        <p
          className={`text-primaryOrange text-center font-poppins leading-relaxed ${
            isRight ? 'md:border-l md:pl-6 border-[#BFBFBF]' : 'md:pr-6'
          }`}
        >
          {description}
        </p>
      </div>
    );
  }
}

export default ExchangeCard;
