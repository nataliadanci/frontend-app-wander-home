import React, { Component } from "react";
import SignUpButton from "./SignUpButton";

class PromoCard extends Component {
  render() {
    return (
      <div className="bg-primaryGray rounded-3xl shadow-md p-10 max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="max-w-xl flex flex-col">
          <h3 className="text-2xl font-bold font-poppins text-primaryBlue mb-4">
            Authentic vacations,
            <br />
            zero accommodation costs
          </h3>

          <p className="text-primaryOrange text-base font-poppins leading-relaxed">
            Discover new places by swapping <br /> homes with verified
            travelers.
            <br />
            Save money and experience local living.
          </p>

          <SignUpButton
            redirectIfLoggedIn
            className="bg-primaryOrange mt-10 text-white"
          >
            Create your account now!
          </SignUpButton>
        </div>

        <div className="flex justify-center md:justify-end">
          <img
            src="/illustration.svg"
            alt="Happy travelers"
            className="w-60 md:w-72 lg:w-80"
          />
        </div>
      </div>
    );
  }
}

export default PromoCard;
