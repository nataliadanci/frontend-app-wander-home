import React, { Component } from "react";
import Cookies from "js-cookie";
import Button from "./components/Button";
import Input from "./components/Input";
import AppNavbar from "./components/AppNavbar";
import Footer from "./components/Footer";

class SwitchComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedRealEstate: null,
      userRealEstates: [],
      selectedUserRealEstate: null,
      startDate: "",
      endDate: "",
      error: "",
      successMessage: "",
    };

    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleSwitchBooking = this.handleSwitchBooking.bind(this);
  }

  async componentDidMount() {
    const loggedInUserId = Cookies.get("loggedInUserId");
    const selectedRealEstateId = Cookies.get("selectedRealEstateForSwitching");

    if (!selectedRealEstateId || !loggedInUserId) {
      this.setState({ error: "Missing data for switch." });
      return;
    }

    try {
      const realEstateRes = await fetch(
        `/real_estates/id/${selectedRealEstateId}`
      );
      const realEstate = await realEstateRes.json();

      const ownedRes = await fetch(
        `/clients/getOwnedRealEstates/${loggedInUserId}`
      );
      const userRealEstates = await ownedRes.json();

      this.setState({
        selectedRealEstate: realEstate,
        userRealEstates: userRealEstates,
      });
    } catch (err) {
      this.setState({ error: "Failed to load data." });
    }
  }

  handleInputChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  async handleSwitchBooking() {
    const { startDate, endDate, selectedRealEstate, selectedUserRealEstate } =
      this.state;

    if (!startDate || !endDate || !selectedUserRealEstate) {
      this.setState({
        error: "Please select both dates and one of your properties.",
      });
      return;
    }

    try {
      const res = await fetch(`/switchBookings/createSwitchBooking`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          start_date: startDate,
          end_date: endDate,
          status: "active",
          primary_real_estate_id: selectedRealEstate.id,
          secondary_real_estate_id: selectedUserRealEstate.id,
        }),
      });

      if (!res.ok) throw new Error("Dates unavailable.");

      this.setState({ successMessage: "Switch created!", error: "" });

      setTimeout(() => {
        this.props.history.push("/profile");
      }, 1000);
    } catch (e) {
      this.setState({ error: e.message });
    }
  }

  render() {
    const {
      selectedRealEstate,
      userRealEstates,
      selectedUserRealEstate,
      startDate,
      endDate,
      error,
      successMessage,
    } = this.state;

    return (
      <div className="flex flex-col min-h-screen">
        <AppNavbar className="bg-white shadow-md sticky top-0 left-0 w-full z-100" />
        <main className="flex-grow">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-6 py-10">
            <div className="bg-white shadow-md rounded-xl p-4 border">
              <h2 className="text-xl font-poppins font-semibold text-primaryOrange mb-3">
                Requested property
              </h2>
              {selectedRealEstate ? (
                <div>
                  <img
                    src={selectedRealEstate.image_path || "/default-image.jpg"}
                    alt="Selected Real Estate"
                    className="w-full h-40 object-cover rounded"
                  />
                  <p className="mt-2 font-poppins font-bold">
                    {selectedRealEstate.title}
                  </p>
                  <p className="font-poppins">
                    {selectedRealEstate.description}
                  </p>
                  <p className=" font-poppins text-sm text-gray-600">
                      {selectedRealEstate.location}
                    </p>
                </div>
              ) : (
                <p>Loading...</p>
              )}
            </div>

            <div className="bg-white shadow-md rounded-xl p-6 flex flex-col justify-between border">
              <h2 className="text-lg font-poppins font-semibold text-primaryBlue mb-4">
                Choose dates
              </h2>
              <div className="space-y-3">
                <Input
                  type="date"
                  name="startDate"
                  value={startDate}
                  onChange={this.handleInputChange}
                />
                <Input
                  type="date"
                  name="endDate"
                  value={endDate}
                  onChange={this.handleInputChange}
                />
              </div>
              <Button
                className="mt-6 bg-primaryBlue text-white"
                onClick={this.handleSwitchBooking}
              >
                Switch Now
              </Button>
              {error && <p className="text-red-500 mt-2">{error}</p>}
              {successMessage && (
                <p className="text-green-500 mt-2">{successMessage}</p>
              )}
            </div>

            <div className="bg-white shadow-md rounded-xl p-4 border">
              <h2 className="text-xl font-semibold font-poppins text-primaryOrange mb-3">
                Your properties
              </h2>
              <div className="space-y-3 max-h-[400px] overflow-y-auto">
                {userRealEstates.map((estate) => (
                  <div
                    key={estate.id}
                    className={`p-3 border rounded-lg cursor-pointer ${
                      selectedUserRealEstate?.id === estate.id
                        ? "border-primaryBlue bg-blue-50"
                        : ""
                    }`}
                    onClick={() =>
                      this.setState({ selectedUserRealEstate: estate })
                    }
                  >
                    <p className="font-poppins font-semibold text-primaryBlue">
                      {estate.title}
                    </p>
                    <p className=" font-poppins text-sm text-gray-600">
                      {estate.location}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
        <Footer className="mt-auto" />
      </div>
    );
  }
}

export default SwitchComponent;
