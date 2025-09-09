import React, { Component } from "react";
import AppNavbar from "./components/AppNavbar";
import Cookies from "js-cookie";
import Button from "./components/Button";
import Input from "./components/Input";
import Avatar from "./components/Avatar";
import Modal from "./components/Modal";
import EditRealEstateComponent from "./EditRealEstateComponent";

import Footer from "./components/Footer";

class RealEstateDetailComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      realEstate: null,
      ownerName: "",
      ownerId: null,
      ownerImage: "",
      error: "",
      startDate: "",
      endDate: "",
      reviews: [],
      isEditRealEstateModalOpen: false,
      successMessage: "",
    };

    this.handleCreateRental = this.handleCreateRental.bind(this);
    this.handleSwitchClick = this.handleSwitchClick.bind(this);
    this.handleAddToFavorites = this.handleAddToFavorites.bind(this);
    this.handleInputChange = this.handleInputChange.bind(this);
    this.openEditRealEstateModal = this.openEditRealEstateModal.bind(this);
    this.closeEditRealEstateModal = this.closeEditRealEstateModal.bind(this);
  }

  async componentDidMount() {
    const { id } = this.props.match.params;

    try {
      const response = await fetch(`/real_estates/id/${id}`);

      if (!response.ok) {
        throw new Error("Real estate not found.");
      }

      const data = await response.json();
      this.setState({ realEstate: data });

      const ownerResponse = await fetch(
        `/real_estates/getRealEstateOwner/${data.id}`
      );
      if (ownerResponse.ok) {
        const ownerData = await ownerResponse.json();
        console.log("OWNER DATA", ownerData);

        this.setState({
          ownerName: `${ownerData.first_name} ${ownerData.last_name}`,
          ownerId: `${ownerData.id}`,
          ownerImage: ownerData.image_path || "",
        });
      }

      const reviewsResponse = await fetch(
        `/real_estates/getReviewsForRealEstate/${id}`
      );

      if (reviewsResponse.ok) {
        const reviewsData = await reviewsResponse.json();
        this.setState({ reviews: reviewsData });
      } else {
        console.warn("Could not load reviews.");
      }
    } catch (error) {
      this.setState({ error: error.message });
    }
  }

  handleInputChange(event) {
    this.setState({ [event.target.name]: event.target.value });
  }

  async handleCreateRental() {
    const { startDate, endDate, realEstate } = this.state;
    const loggedInUserId = Cookies.get("loggedInUserId");
    if (!loggedInUserId) {
      this.setState({ error: "You must be logged in to rent a property." });
      return;
    }

    if (!startDate || !endDate) {
      this.setState({
        error: "Please select both check-in and check-out dates.",
        successMessage: "",
      });
      return;
    }

    try {
      const response = await fetch("/rentals/createRental", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          start_date: startDate,
          end_date: endDate,
          guest_id: loggedInUserId,
          real_estate_id: realEstate.id,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to rent the property.");
      }
      this.setState({
        successMessage: "Successfully rented the property!",
        error: "",
      });
      setTimeout(() => {
        this.props.history.push("/profile");
      }, 500);
    } catch (error) {
      this.setState({ error: error.message, successMessage: "" });
    }
  }

  handleSwitchClick() {
    const loggedInUserId = Cookies.get("loggedInUserId");
    if (!loggedInUserId) {
      this.setState({ error: "You must be logged in to initiate a switch." });
      return;
    }

    Cookies.set("selectedRealEstateForSwitching", this.state.realEstate.id);
    this.props.history.push("/switch");
  }

  async handleAddToFavorites() {
    const { realEstate } = this.state;
    const loggedInUserId = Cookies.get("loggedInUserId");

    if (!loggedInUserId) {
      this.setState({ error: "You must be logged in to add favorites." });
      return;
    }

    try {
      const response = await fetch(
        `/clients/addRealEstateToFavorites/${loggedInUserId}/${realEstate.id}`,
        {
          method: "PUT",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to add to favorites.");
      }

      this.setState({
        successMessage: "Added to favorites!",
        error: "",
      });

      this.props.history.push("/profile");
    } catch (error) {
      this.setState({ error: error.message, successMessage: "" });
    }
  }

  openEditRealEstateModal = () =>
    this.setState({ isEditRealEstateModalOpen: true });
  closeEditRealEstateModal = () =>
    this.setState({ isEditRealEstateModalOpen: false });

  renderStars(rating) {
    const maxStars = 5;
    const filledStars = Math.round(rating);

    return (
      <div className="flex gap-1">
        {Array.from({ length: maxStars }, (_, i) => (
          <span
            key={i}
            className={i < filledStars ? "text-primaryOrange" : "text-gray-300"}
          >
            ★
          </span>
        ))}
      </div>
    );
  }

  render() {
    const {
      realEstate,
      reviews,
      startDate,
      endDate,
      ownerId,
    } = this.state;

    if (!realEstate) {
      return <div className="text-center mt-10">Loading...</div>;
    }

    const loggedInUserId = Cookies.get("loggedInUserId");
    console.log("LoggedInUser and owner:", loggedInUserId, ownerId);

    return (
      <div>
        <AppNavbar />
        <div
          className="h-[500px] bg-cover bg-center relative"
          style={{
            backgroundImage: `url('${realEstate.image_path}')`,
          }}
        ></div>

        {(this.state.error || this.state.successMessage) && (
          <div className="max-w-4xl mx-auto mt-8 mb-4 px-6 py-3 rounded-lg shadow-md text-center font-poppins bg-white border border-gray-300">
            {this.state.error && (
              <p className="text-red-500 text-base">{this.state.error}</p>
            )}
            {this.state.successMessage && (
              <p className="text-green-600 text-base">
                {this.state.successMessage}
              </p>
            )}
          </div>
        )}

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-40 px-4 py-8">
          <div className="lg:col-span-2 space-y-6">
            <h1 className="text-3xl font-poppins font-bold text-primaryOrange mb-10 ">
              {realEstate.title}
            </h1>
            <div className="font-poppins text-primaryBlue">
              <h2 className="text-lg font-semibold mb-1">Description</h2>
              <p>{realEstate.description}</p>
            </div>

            <hr className=" border-gray-500" />

            <div className="font-poppins text-primaryBlue">
              <h2 className="text-lg font-semibold mb-1">Location</h2>
              <p>{realEstate.location}</p>
            </div>

            <hr className=" border-gray-500" />

            <div className="font-poppins text-primaryBlue">
              <h2 className="text-lg font-semibold mb-4">Reviews</h2>
              {reviews.length > 0 ? (
                <div className="flex flex-wrap gap-4">
                  {reviews.map((review, index) => (
                    <div
                      key={index}
                      className="flex-1 min-w-[220px] max-w-[300px] border border-gray-200 p-3 rounded-lg shadow-sm bg-white"
                    >
                      <p className="text-sm text-gray-700 mb-2 break-words">
                        {review.client_name}
                      </p>
                      <p className="text-sm text-gray-700 mb-2 break-words">
                        {review.comment}
                      </p>
                      <p className="text-sm text-gray-700 mb-2 break-words">
                        {review.date_added}
                      </p>
                      {this.renderStars(review.rating)}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">
                  No reviews yet for this property.
                </p>
              )}
            </div>
          </div>

          <div className="space-y-6">
            {ownerId !== loggedInUserId ? (
              <div className="w-[300px] h-[250px] rounded-2xl border border-gray-300 bg-white p-6 flex flex-col justify-between ">
                <div className="flex justify-center items-center gap-4">
                  <Avatar
                    src={this.state.ownerImage || "/default-avatar.jpg"}
                    className="w-14 h-14"
                  />

                  <h2 className="text-lg text-primaryBlue font-poppins font-semibold  ">
                    {this.state.ownerName}
                  </h2>
                </div>

                <hr className=" border-gray-500" />

                <div className="flex flex-col gap-3">
                  <Button
                    className="w-full flex items-center justify-center gap-2"
                    onClick={this.handleSwitchClick}
                  >
                    Switch
                  </Button>

                  <Button
                    onClick={this.handleAddToFavorites}
                    className="w-full flex items-center justify-center gap-2"
                  >
                    Add to favorites
                  </Button>
                </div>
              </div>
            ) : (
              <div></div>
            )}

            {ownerId === loggedInUserId && (
              <div className="flex flex-col gap-3">
                <Button
                  className="w-full font-semibold"
                  onClick={() => this.props.history.push("/profile")}
                >
                  Back to profile
                </Button>

                <Button
                  className="w-full font-semibold bg-yellow-600 text-white"
                  onClick={this.openEditRealEstateModal}
                >
                  Edit real estate
                </Button>
              </div>
            )}

            {ownerId !== loggedInUserId ? (
              <div className="w-[300px] h-[350px] rounded-2xl border border-gray-300 bg-white p-6 flex flex-col justify-between font-poppins font-semibold ">
                <h2 className="text-lg text-primaryBlue">Book this property</h2>
                <div>
                  <label className="text-primaryBlue text-sm">Check in</label>
                  <Input
                    type="date"
                    name="startDate"
                    value={startDate}
                    onChange={this.handleInputChange}
                    className="w-full border rounded px-3 py-2"
                  />
                </div>

                <div>
                  <label className="text-primaryBlue text-sm">Check out</label>
                  <Input
                    type="date"
                    name="endDate"
                    value={endDate}
                    onChange={this.handleInputChange}
                    className="w-full border rounded px-3 py-2"
                  />
                </div>

                <Button
                  className="w-full bg-primaryBlue text-white px-4 py-2 rounded-full"
                  onClick={this.handleCreateRental}
                >
                  Rent
                </Button>
              </div>
            ) : (
              <div></div>
            )}
          </div>

          <Modal
            isOpen={this.state.isEditRealEstateModalOpen}
            onClose={this.closeEditRealEstateModal}
          >
            <EditRealEstateComponent
              realEstate={this.state.realEstate}
              onSuccess={() => window.location.reload()}
              onCancel={this.closeEditRealEstateModal}
            />
          </Modal>
        </div>
        <Footer />
      </div>
    );
  }
}
export default RealEstateDetailComponent;
