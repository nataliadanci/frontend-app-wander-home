import React, { Component } from "react";
import "./App.css";
import AppNavbar from "./components/AppNavbar";
import Footer from "./components/Footer";
import SignUpButton from "./components/SignUpButton";
import Button from "./components/Button";
import GuideCard from "./components/GuideCard";
import ExchangeCard from "./components/ExchangeCard";

class HowItWorks extends Component {
  constructor(props) {
    super(props);
    this.handleViewAllRealEstates = this.handleViewAllRealEstates.bind(this);
  }

  handleViewAllRealEstates() {
    this.props.history.push("/realestates");
  }

  render() {
    return (
      <div className="bg-white">
        <div
          className="h-[500px] bg-cover bg-no-repeat bg-[position:center_top_-18rem] relative"
          style={{ backgroundImage: "url('/helpBg.jpg')" }}
        >
          <AppNavbar />

          <div className="flex flex-col items-center justify-center text-center pt-32 px-4">
            <h1 className="text-white text-3xl md:text-5xl font-poppins font-semibold mb-2">
              WanderHome : How it works?
            </h1>
            <p className="text-white text-lg md:text-2xl font-poppins mb-4">
              Swap keys, unlock memories
            </p>
            <SignUpButton
              redirectIfLoggedIn
              className="bg-white text-primaryBlue"
            >
              Join us now!
            </SignUpButton>
          </div>
        </div>

        <section className="bg-white py-10 px-6">
          <h2 className="text-primaryOrange font-poppins font-bold text-3xl text-center mb-10">
            How do I get started?
          </h2>

          <div className="flex justify-center mb-10">
            <SignUpButton
              redirectIfLoggedIn
              className="bg-primaryBlue text-white font-poppins font-semibold rounded-full px-6 py-2"
            >
              Build your traveler profile
            </SignUpButton>
          </div>

          <GuideCard />
        </section>

        <section className="bg-white py-16 px-8 md:px-16">
          <h2 className="text-primaryOrange font-poppins font-bold text-3xl text-center mb-8">
            What kind of exchanges are available?
          </h2>

          <div className="bg-primaryGray rounded-3xl shadow-md p-4 md:p-6 flex flex-col md:flex-row max-w-3xl mx-auto">
            <ExchangeCard
              title="Mutual Exchange"
              description="Swap homes with a fellow traveler! Both parties agree to exchange their places for a fun, unique experience"
            />
            <ExchangeCard
              title="One-way Exchange"
              description="Offer your home to someone in need and get something extra in return! Whether it's pet-sitting, plant care, or home maintenance, it's a win-win!"
              isRight
            />
          </div>

          <div className="flex justify-center mt-12">
            <Button
              onClick={this.handleViewAllRealEstates}
              className="bg-primaryBlue text-white font-bold"
            >
              Look for an exchange
            </Button>
          </div>
        </section>
        <Footer />
      </div>
    );
  }
}
export default HowItWorks;
