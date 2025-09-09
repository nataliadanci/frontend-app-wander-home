import React, { Component } from 'react';
import Lottie from 'lottie-react';

class LoadingComponent extends Component {
  render() {
    return (
      <div className="flex flex-col items-center justify-center h-screen font-poppins text-center space-y-6">
        <Lottie
          path="/animation.json"
          loop={true}
          autoplay={true}
          className="w-64 h-64"
        />
        <p className="text-primaryBlue text-lg font-semibold">
          Preparing your next adventure...
        </p>
      </div>
    );
  }
}

export default LoadingComponent;
