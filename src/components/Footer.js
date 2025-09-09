import React, { Component } from 'react';

class Footer extends Component {
  render() {
    return (
      <footer className="bg-primaryOrange text-primaryBlue py-4 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm font-poppins font-semibold">
          <div className="flex items-center space-x-2">
            <span>Terms of Use</span>
            <span className="border-l border-primaryBlue h-4"></span>
            <span>Privacy Policy</span>
          </div>

          <div className="flex items-center space-x-2 font-poppins">
            <span>Copyright © 2025</span>
            <span className="border-l border-primaryBlue h-4"></span>
            <span>WanderHome</span>
            <span className="border-l border-primaryBlue h-4"></span>
            <span>All rights reserved</span>
          </div>
        </div>
      </footer>
    );
  }
}

export default Footer;
