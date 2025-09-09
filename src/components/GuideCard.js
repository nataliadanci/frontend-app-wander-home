import React, { Component } from "react";

class GuideCard extends Component {
  render() {
    return (
      <div className="bg-[#F2F2F2] w-[1169px] h-[302px] mx-auto rounded-[30px] shadow-md flex justify-between items-center px-12">
        <div className="flex flex-col items-center text-center w-1/3 px-4">
          <img src="/homeIcon.png" alt="Home" className="w-18 h-16 mb-6" />
          <p className="text-primaryBlue font-poppins font-bold text-lg leading-snug">
          Build your profile and get ready <br/> for unique travel experiences
          </p>
        </div>
        <div className="h-[60%] w-[1px] bg-[#BFBFBF]" />
        <div className="flex flex-col items-center text-center w-1/3 px-4">
          <p className="text-primaryBlue font-poppins font-bold text-lg leading-snug mb-6">
            Find cozy homes in <br /> breathtaking destinations
          </p>
          <img src="/globeIcon.png" alt="Globe" className="w-16 h-16" />
        </div>
        <div className="h-[60%] w-[1px] bg-[#BFBFBF]" />
        <div className="flex flex-col items-center text-center w-1/3 px-4">
          <img src="/messageIcon.png" alt="Message" className="w-18 h-16 mb-6" />
          <p className="text-primaryBlue font-poppins font-bold text-lg leading-snug">
            Connect with other members <br/> and start your exchange
          </p>
        </div>
      </div>
    );
  }
}

export default GuideCard;
