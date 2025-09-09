import React, { Component } from "react";
import "./App.css";
import AppNavbar from "./components/AppNavbar";
import Footer from "./components/Footer";
import PromoCard from "./components/PromoCard";
import StepCard from "./components/StepCard";
import Button from "./components/Button";
import Cookies from "js-cookie";

const steps = [
  {
    id: 1,
    icon: "/planeIcon.png",
    step: "1",
    title: "Build your profile and get ready for unique travel experiences",
  },
  {
    id: 2,
    icon: "/globeIcon.png",
    step: "2",
    title: "Find cozy homes in breathtaking destinations",
  },
  {
    id: 3,
    icon: "/sendIcon.png",
    step: "3",
    title: "Connect with other members and start your exchange",
  },
];

class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      totalRealEstates: 0,
      realEstates: [],
    };
    this.handleGoToHowItWorks = this.handleGoToHowItWorks.bind(this);
    this.handleViewAllRealEstates = this.handleViewAllRealEstates.bind(this);
  }

  componentDidMount() {
    const loggedInUserId = Cookies.get("loggedInUserId");
    if (typeof loggedInUserId != "undefined") {
      fetch(`/clients/getRealEstatesForClient/${loggedInUserId}`)
        .then((response) => response.json())
        .then((data) => this.setState({ realEstates: data }));
    } else {
      fetch("/real_estates/all")
        .then((response) => response.json())
        .then((data) => this.setState({ realEstates: data }));
    }
  }

  handleGoToHowItWorks() {
    this.props.history.push("/help");
  }

  handleViewAllRealEstates() {
    this.props.history.push("/realestates");
  }

  handleViewDetailsClick(id) {
    this.props.history.push(`/realestates/${id}`);
  }

  render() {
    return (
      <div className="bg-white">
        <div
          className="h-[500px] bg-cover bg-center relative"
          style={{ backgroundImage: "url('/colosseum.jpg')" }}
        >
          <AppNavbar />
          <div className="flex flex-col items-start justify-center pt-16 px-3 max-w-6xl mx-auto  ">
            <h1 className="text-4xl font-bold text-primaryOrange">
              Wander the world,
              <br />
              <span className="text-primaryOrange">feel at home</span>
            </h1>
          </div>
        </div>
        <div className="mt-20"></div>

        <div className="max-w-6xl mx-auto  z-10 relative">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold font-poppins text-primaryBlue">
              Cozy homes you might like
            </h2>
            <button
              className="text-primaryBlue font-semibold font-poppins hover:underline mr-32"
              onClick={this.handleViewAllRealEstates}
            >
              See more →
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {this.state.realEstates.slice(0, 3).map((realEstate) => (
              <div
                key={realEstate.id}
                className="rounded-xl bg-primaryGray w-[240px] h-[230px] p-6 shadow-md flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-primaryOrange font-poppins font-bold text-lg mb-2">
                    {realEstate.title}
                  </h3>
                  <p className="text-sm text-gray-600 font-poppins">
                    {realEstate.location}
                  </p>
                </div>
                <div className="mt-auto">
                  {realEstate.status === "active" ? (
                    <Button
                      className="w-full bg-primaryBlue text-white text-sm font-semibold"
                      onClick={() => this.handleViewDetailsClick(realEstate.id)}
                    >
                      View details
                    </Button>
                  ) : (
                    <p className="text-sm text-red-500 font-poppins text-center">
                      Real estate has been disabled
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20"></div>

        <PromoCard />
        <div className="mb-20"></div>
        <section className="bg-white px-8 pb-20">
          <h2 className="text-2xl font-poppins font-bold text-primaryBlue mb-12 ml-40">
            How to get started?
          </h2>

          <div className="flex flex-col items-center gap-10">
            <div className="flex flex-col md:flex-row gap-10">
              {steps.map((step) => (
                <StepCard
                  key={step.id}
                  icon={step.icon}
                  step={step.step}
                  title={step.title}
                  description={step.description}
                />
              ))}
            </div>

            <Button onClick={this.handleGoToHowItWorks} className="mt-6 py-3">
              Find out more about our exchanges
            </Button>
          </div>
        </section>
        <Footer />
      </div>
    );
  }
}
export default Home;
