import React, { Component } from "react";
import Button from "./components/Button";
import AppNavbar from "./components/AppNavbar";
import Cookies from "js-cookie";
import Footer from "./components/Footer";

class RealEstateListComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      realEstates: [],
    };
    this.handleViewDetailsClick = this.handleViewDetailsClick.bind(this);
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

  handleViewDetailsClick(id) {
    this.props.history.push(`/realestates/${id}`);
  }

  render() {
    const { realEstates, isLoading } = this.state;

    if (isLoading) {
      return <p>Loading...</p>;
    }

    const realEstateList = realEstates.map((realEstate) => (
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
    ));

    return (
      <div className="flex flex-col min-h-screen">
        <AppNavbar className="bg-white shadow-md sticky top-0 left-0 w-full z-100" />

        <div className="flex-grow max-w-7xl mx-auto px-6 py-10">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold font-poppins text-primaryBlue">
              Escape your everyday routine with our unique stays across the
              world
            </h3>
          </div>
          <div className="justify-items-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-8">
              {realEstateList}
            </div>
          </div>
        </div>

        <Footer />
      </div>
    );
  }
}

export default RealEstateListComponent;
