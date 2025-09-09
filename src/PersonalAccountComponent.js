import React, { Component } from "react";
import AppNavbar from "./components/AppNavbar";
import Avatar from "./components/Avatar";
import Cookies from "js-cookie";
import Button from "./components/Button";
import Input from "./components/Input";
import Modal from "./components/Modal";
import EditPersonalAccountComponent from "./EditPersonalAccountComponent";
import AddRealEstateComponent from "./AddRealEstateComponent";
import Footer from "./components/Footer";
import LoadingComponent from "./components/LoadingComponent";

class PersonalAccountComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      client: null,
      pastRentals: [],
      upcomingRentals: [],
      ongoingRentals: [],
      ownedRealEstates: [],
      switchBookings: [],
      pastSwitchBookings: [],
      upcomingSwitchBookings: [],
      ongoingSwitchBookings: [],
      favorites: [],
      isEditPersonalAccountModalOpen: false,
      isAddRealEstateModalOpen: false,
      isReviewModalOpen: false,
      selectedRealEstateId: null,
      review: {
        comment: "",
        rating: 0,
      },
      error: "",
    };

    this.openEditPersonalAccountModal =
      this.openEditPersonalAccountModal.bind(this);
    this.closeEditPersonalAccountModal =
      this.closeEditPersonalAccountModal.bind(this);
    this.openAddRealEstateModal = this.openAddRealEstateModal.bind(this);
    this.closeAddRealEstateModal = this.closeAddRealEstateModal.bind(this);
    this.openReviewModal = this.openReviewModal.bind(this);
    this.closeReviewModal = this.closeReviewModal.bind(this);
    this.handleReviewInputChange = this.handleReviewInputChange.bind(this);
    this.handleStarClick = this.handleStarClick.bind(this);
    this.handleSubmitReview = this.handleSubmitReview.bind(this);
    this.handleViewDetailsClick = this.handleViewDetailsClick.bind(this);
    this.handleAddClick = this.handleAddClick.bind(this);
  }

  async componentDidMount() {
    const loggedInUserId = Cookies.get("loggedInUserId");

    if (!loggedInUserId) {
      this.setState({ error: "You must be logged in to view your account." });
      return;
    }

    try {
      const clientResponse = await fetch(`/clients/id/${loggedInUserId}`);
      if (!clientResponse.ok) throw new Error("Failed to load client data.");
      const client = await clientResponse.json();

      fetch(`/clients/getOwnedRealEstates/${loggedInUserId}`)
        .then((response) => response.json())
        .then((data) => this.setState({ ownedRealEstates: data }));

      const pastRes = await fetch(`/clients/getPastRentals/${loggedInUserId}`);
      if (!pastRes.ok) throw new Error("Failed to load past rentals.");
      const pastRentalsList = await pastRes.json();

      const pastRentals = [];
      for (const rental of pastRentalsList) {
        try {
          const res = await fetch(`/real_estates/id/${rental.real_estate_id}`);
          const realEstate = await res.json();

          const checkRes = await fetch(
            `/clients/hasClientReviewedRealEstate/${loggedInUserId}/${rental.real_estate_id}`
          );
          const alreadyReviewed = await checkRes.json();

          pastRentals.push({
            ...rental,
            real_estate_title: realEstate.title,
            alreadyReviewed,
          });
        } catch {
          pastRentals.push({
            ...rental, //preia toate campurile din obiectul rental + urmatoarele 2 = obiectul pastRental
            real_estate_title: "Unknown title",
            alreadyReviewed: false,
          });
        }
      }

      const upcomingRes = await fetch(
        `/clients/getUpcomingRentals/${loggedInUserId}`
      );
      if (!upcomingRes.ok) throw new Error("Failed to load upcoming rentals.");
      const upcomingRentalsList = await upcomingRes.json();

      const upcomingRentals = [];
      for (const rental of upcomingRentalsList) {
        try {
          const res = await fetch(`/real_estates/id/${rental.real_estate_id}`);
          const realEstate = await res.json();
          upcomingRentals.push({
            ...rental,
            real_estate_title: realEstate.title,
          });
        } catch {
          upcomingRentals.push({
            ...rental,
            real_estate_title: "Unknown title",
          });
        }
      }

      const ongoingRes = await fetch(
        `/clients/getOngoingRentals/${loggedInUserId}`
      );
      if (!ongoingRes.ok) throw new Error("Failed to load ongoing rentals.");
      const ongoingRentalsList = await ongoingRes.json();

      const ongoingRentals = [];
      for (const rental of ongoingRentalsList) {
        try {
          const res = await fetch(`/real_estates/id/${rental.real_estate_id}`);
          const realEstate = await res.json();
          ongoingRentals.push({
            ...rental,
            real_estate_title: realEstate.title,
          });
        } catch {
          ongoingRentals.push({
            ...rental,
            real_estate_title: "Unknown title",
          });
        }
      }

      this.setState({ ongoingRentals });

      const pastSwitchRes = await fetch(
        `/switchBookings/pastSwitchBookingsForClient/${loggedInUserId}`
      );
      const upcomingSwitchRes = await fetch(
        `/switchBookings/upcomingSwitchBookingsForClient/${loggedInUserId}`
      );
      const ongoingSwitchRes = await fetch(
        `/switchBookings/ongoingSwitchBookingsForClient/${loggedInUserId}`
      );

      const pastSwitches = pastSwitchRes.ok ? await pastSwitchRes.json() : []; //se verifica daca raspunsul este ok daca nu returneaza o lista goala
      const upcomingSwitches = upcomingSwitchRes.ok ? await upcomingSwitchRes.json() : [];
      const ongoingSwitches = ongoingSwitchRes.ok ? await ongoingSwitchRes.json() : [];

      const enrichBooking = async (booking) => {
        let primaryTitle = "Unknown",
          secondaryTitle = "Unknown";
        try {
          const res1 = await fetch(
            `/real_estates/id/${booking.primary_real_estate_id}`
          );
          primaryTitle = (await res1.json()).title;
        } catch {}
        try {
          const res2 = await fetch(
            `/real_estates/id/${booking.secondary_real_estate_id}`
          );
          secondaryTitle = (await res2.json()).title;
        } catch {}
        return {
          ...booking,
          primary_title: primaryTitle,
          secondary_title: secondaryTitle,
        };
      };

      const pastSwitchBookings = await Promise.all(
        pastSwitches.map(enrichBooking)
      );
      const upcomingSwitchBookings = await Promise.all(
        upcomingSwitches.map(enrichBooking)
      );
      const ongoingSwitchBookings = await Promise.all(
        ongoingSwitches.map(enrichBooking)
      );

      this.setState({
        pastSwitchBookings,
        upcomingSwitchBookings,
        ongoingSwitchBookings,
      });

      const favoritesResponse = await fetch(
        `/real_estates/getClientsFavoriteRealEstates/${loggedInUserId}`
      );
      if (!favoritesResponse.ok) throw new Error("Failed to load favorites.");
      const favorites = await favoritesResponse.json();

      this.setState({ client, pastRentals, upcomingRentals, favorites });
    } catch (err) {
      this.setState({ error: err.message });
    }
  }

  openEditPersonalAccountModal() {
    this.setState({ isEditPersonalAccountModalOpen: true });
  }

  closeEditPersonalAccountModal = () => {
    this.setState({ isEditPersonalAccountModalOpen: false });
  };

  openAddRealEstateModal() {
    this.setState({ isAddRealEstateModalOpen: true });
  }

  closeAddRealEstateModal() {
    this.setState({ isAddRealEstateModalOpen: false });
  }

  openReviewModal(realEstateId) {
    this.setState({
      isReviewModalOpen: true,
      selectedRealEstateId: realEstateId,
      review: { comment: "", rating: 0 },
      error: "",
      success: "",
    });
  }

  closeReviewModal() {
    this.setState({ isReviewModalOpen: false });
  }

  handleReviewInputChange(e) {
    const { name, value } = e.target;
    this.setState((prev) => ({
      review: { ...prev.review, [name]: value },
    }));
  }

  handleStarClick(rating) {
    this.setState((prev) => ({
      review: { ...prev.review, rating },
    }));
  }

  async handleSubmitReview() {
    const clientId = Cookies.get("loggedInUserId");
    const { selectedRealEstateId, review } = this.state;

    if (!review.comment || !review.rating) {
      this.setState({ error: "Please provide comment and rating." });
      return;
    }

    try {
      const res = await fetch("/clients/addReview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          comment: review.comment,
          rating: review.rating,
          client_id: parseInt(clientId),
          real_estate_id: parseInt(selectedRealEstateId),
        }),
      });

      if (!res.ok) throw new Error("Failed to submit review.");
      this.setState({ success: "Review submitted!", error: "" });

      setTimeout(() => {
        this.props.history.push(`/realestates/${selectedRealEstateId}`);
      }, 500);
    } catch (err) {
      this.setState({ error: err.message, success: "" });
    }
  }

  async handleRemoveFavorite(realEstateId) {
    const loggedInUserId = Cookies.get("loggedInUserId");

    try {
      const response = await fetch(
        `/clients/removeRealEstateFromFavorites/${loggedInUserId}/${realEstateId}`,
        {
          method: "PUT",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to remove from favorites.");
      }

      this.setState((prevState) => ({
        favorites: prevState.favorites.filter((fav) => fav.id !== realEstateId),
        error: "",
      }));
    } catch (err) {
      this.setState({ error: err.message });
    }
  }

  handleViewDetailsClick(id) {
    this.props.history.push(`/realestates/${id}`);
  }

  handleAddClick() {
    this.openAddRealEstateModal();
  }

  async cancelRental(rentalId, startDate, endDate) {
    try {
      const response = await fetch(`/rentals/update/${rentalId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          start_date: startDate,
          end_date: endDate,
          status: "inactive",
        }),
      });

      if (!response.ok) throw new Error("Failed to cancel rental.");
      this.componentDidMount();
    } catch (err) {
      this.setState({ error: err.message });
    }
  }

  async cancelSwitch(switchId, startDate, endDate) {
    try {
      const response = await fetch(`/switchBookings/update/${switchId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          start_date: startDate,
          end_date: endDate,
          status: "inactive",
        }),
      });

      if (!response.ok) throw new Error("Failed to cancel switch booking.");
      this.componentDidMount();
    } catch (err) {
      this.setState({ error: err.message });
    }
  }

  render() {
    const { client, favorites, error, ownedRealEstates } = this.state;

    if (error) {
      return <div className="text-red-500 text-center mt-10">{error}</div>;
    }

    if (!client) {
      return <LoadingComponent />;
    }

    const ownedRealEstateList = ownedRealEstates.map((realEstate) => (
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
              Real estate has been disabled by admin
            </p>
          )}
        </div>
      </div>
    ));

    return (
      <div className="min-h-screen flex flex-col bg-white">
        <AppNavbar className="bg-white shadow-md fixed top-0 left-0 w-full z-50" />

        <div className="w-full max-w-[1200px] mx-auto px-8 pt-32">
          <div className="flex flex-row items-center gap-6 ml-2 md:ml-0">
            <Avatar
              src={client.image_path || "/default-avatar.jpg"}
              alt={`${client.first_name} ${client.last_name}`}
              className="w-20 h-20"
            />

            <div className="flex flex-col justify-center text-left">
              <h1 className="text-2xl font-semibold font-poppins text-primaryOrange">
                {client.first_name} {client.last_name}
              </h1>
            </div>
            <Button onClick={this.openEditPersonalAccountModal}>
              Edit profile
            </Button>

            <Button onClick={this.handleAddClick} className="ml-auto">
              Add real estate
            </Button>
          </div>

          <hr className="my-8 border-gray-500" />

          <section className="mt-10">
            <h2 className="text-xl font-poppins font-semibold text-primaryBlue mb-4">
              Description
            </h2>
            <p className="text-gray-700 font-poppins leading-relaxed">
              {client.description || "No description provided."}
            </p>
          </section>

          <hr className="my-8 border-gray-500" />

          <section className="mt-10">
            <h2 className="text-xl font-poppins font-semibold text-primaryBlue mb-4">
              Contact
            </h2>
            <div className="text-gray-700 font-poppins space-y-2">
              <p>{client.email}</p>
              <p>{client.phone || "No phone number provided yet."}</p>
            </div>
          </section>

          <hr className="my-8 border-gray-500" />

          <h2 className="text-xl font-semibold font-poppins text-primaryBlue mb-4">
            Your real estates
          </h2>
          <div className="justify-items-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-8">
              {ownedRealEstateList}
            </div>
          </div>

          <section className="mt-8">
            <h2 className="text-xl font-semibold font-poppins text-primaryBlue mb-4">
              Your reservations
            </h2>

            <hr className="my-8 border-gray-300" />

            <h3 className="text-lg font-semibold font-poppins text-yellow-600 mb-4">
              Ongoing reservations
            </h3>
            {this.state.ongoingRentals.length === 0 ? (
              <p className="text-sm text-gray-600 font-poppins">
                You have no ongoing reservations today.
              </p>
            ) : (
              <div className="flex flex-wrap gap-y-6 gap-x-4">
                {this.state.ongoingRentals.map((rental) => (
                  <div
                    key={rental.id}
                    className="rounded-xl bg-primaryGray w-[240px] h-[150px] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-primaryOrange font-poppins font-semibold text-base mb-2">
                        {rental.real_estate_title}
                      </p>
                      <p className="text-primaryBlue font-poppins text-sm mb-1">
                        From: {rental.start_date}
                      </p>
                      <p className="text-primaryBlue font-poppins text-sm">
                        To: {rental.end_date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <hr className="my-8 border-gray-300" />

            <h3 className="text-lg font-semibold font-poppins text-green-600 mb-4 mt-4">
              Upcoming reservations
            </h3>
            {this.state.upcomingRentals.length === 0 ? (
              <p className="text-sm text-gray-600 font-poppins">
                You have no upcoming reservations.
              </p>
            ) : (
              <div className="flex flex-wrap gap-y-6 gap-x-4">
                {this.state.upcomingRentals.map((rental) => (
                  <div
                    key={rental.id}
                    className="rounded-xl bg-primaryGray w-[240px] h-[220px] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-primaryOrange font-poppins font-semibold text-base mb-2 break-words">
                        {rental.real_estate_title}
                      </p>
                      <p className="text-primaryBlue font-poppins text-sm mb-1">
                        From: {rental.start_date}
                      </p>
                      <p className="text-primaryBlue font-poppins text-sm">
                        To: {rental.end_date}
                      </p>
                    </div>

                    <div className="mt-4">
                      {rental.status === "inactive" ? (
                        <p className="text-red-500 text-sm font-poppins text-center">
                          Canceled reservation
                        </p>
                      ) : (
                        <Button
                          className="bg-red-600 text-white text-sm font-semibold w-full"
                          onClick={() =>
                            this.cancelRental(
                              rental.id,
                              rental.start_date,
                              rental.end_date
                            )
                          }
                        >
                          Cancel
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <hr className="my-8 border-gray-300" />

            <h3 className="text-lg font-semibold font-poppins text-primaryBlue mb-4 mt-4">
              Past reservations
            </h3>
            {this.state.pastRentals.length === 0 ? (
              <p className="text-sm text-gray-600 font-poppins">
                You have no past reservations.
              </p>
            ) : (
              <div className="flex flex-wrap gap-y-6 gap-x-4">
                {this.state.pastRentals.map((rental) => (
                  <div
                    key={rental.id}
                    className="rounded-xl bg-primaryGray w-[240px] h-[190px] p-6 flex flex-col justify-between"
                    style={{ flex: "0 0 auto" }}
                  >
                    <div>
                      <p className="text-primaryOrange font-poppins font-semibold text-base mb-2">
                        {rental.real_estate_title}
                      </p>
                      <p className="text-primaryBlue font-poppins text-sm mb-1">
                        From: {rental.start_date}
                      </p>
                      <p className="text-primaryBlue font-poppins text-sm">
                        To: {rental.end_date}
                      </p>
                    </div>

                    {rental.alreadyReviewed ? (
                      <p className="text-sm text-gray-600 font-poppins text-center mt-2">
                        Already reviewed
                      </p>
                    ) : (
                      <Button
                        onClick={() =>
                          this.openReviewModal(rental.real_estate_id)
                        }
                      >
                        Review
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          <hr className="my-8 border-gray-500" />

          <section className="mt-8">
            <h2 className="text-xl font-semibold font-poppins text-primaryBlue mb-4">
              Your switches
            </h2>

            <h3 className="text-lg font-semibold font-poppins text-yellow-600 mb-4 mt-4">
              Ongoing switches
            </h3>
            {this.state.ongoingSwitchBookings.length === 0 ? (
              <p className="text-sm text-gray-600 font-poppins">
                You have no ongoing switches.
              </p>
            ) : (
              <div className="flex flex-wrap gap-y-6 gap-x-4">
                {this.state.ongoingSwitchBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="rounded-xl bg-primaryGray w-[240px] h-[180px] p-6 shadow-md flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-primaryOrange font-poppins font-semibold text-base mb-2">
                        {booking.primary_title} ⇄ {booking.secondary_title}
                      </p>
                      <p className="text-sm text-primaryBlue font-poppins mb-1">
                        From: {booking.start_date}
                      </p>
                      <p className="text-sm text-primaryBlue font-poppins">
                        To: {booking.end_date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <h3 className="text-lg font-semibold font-poppins text-green-600 mb-4 mt-8">
              Upcoming switches
            </h3>
            {this.state.upcomingSwitchBookings.length === 0 ? (
              <p className="text-sm text-gray-600 font-poppins">
                You have no upcoming switches.
              </p>
            ) : (
              <div className="flex flex-wrap gap-y-6 gap-x-4">
                {this.state.upcomingSwitchBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="rounded-xl bg-primaryGray w-[240px] h-[220px] p-6 shadow-md flex flex-col justify-between"
                  >
                    <div className="flex-grow">
                      <p className="text-primaryOrange font-poppins font-semibold text-base mb-2 break-words line-clamp-2">
                        {booking.primary_title} ⇄ {booking.secondary_title}
                      </p>
                      <p className="text-sm text-primaryBlue font-poppins mb-1">
                        From: {booking.start_date}
                      </p>
                      <p className="text-sm text-primaryBlue font-poppins">
                        To: {booking.end_date}
                      </p>
                    </div>
                    <div className="mt-2">
                      {booking.status === "inactive" ? (
                        <p className="text-sm text-red-500 font-poppins text-center">
                          Canceled switch
                        </p>
                      ) : (
                        <Button
                          className="bg-red-500 font-poppins text-white text-sm px-4 py-2 w-full"
                          onClick={() =>
                            this.cancelSwitch(
                              booking.id,
                              booking.start_date,
                              booking.end_date
                            )
                          }
                        >
                          Cancel
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <h3 className="text-lg font-semibold font-poppins text-primaryBlue mb-4 mt-8">
              Past switches
            </h3>
            {this.state.pastSwitchBookings.length === 0 ? (
              <p className="text-sm text-gray-600 font-poppins">
                You have no past switches.
              </p>
            ) : (
              <div className="flex flex-wrap gap-y-6 gap-x-4">
                {this.state.pastSwitchBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="rounded-xl bg-primaryGray w-[240px] h-[180px] p-6 shadow-md flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-primaryOrange font-poppins font-semibold text-base mb-2">
                        {booking.primary_title} ⇄ {booking.secondary_title}
                      </p>
                      <p className="text-sm text-primaryBlue font-poppins mb-1">
                        From: {booking.start_date}
                      </p>
                      <p className="text-sm text-primaryBlue font-poppins">
                        To: {booking.end_date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <hr className="my-8 border-gray-500" />

          <section className="mt-8">
            <h2 className="text-xl font-semibold font-poppins text-primaryBlue mb-4">
              Your favorites
            </h2>
            {favorites.length === 0 ? (
              <p className="text-sm text-gray-600 font-poppins">
                You haven't added any favorites yet.
              </p>
            ) : (
              <div className="flex flex-wrap gap-y-6 gap-x-4">
                {favorites.map((favorite) => (
                  <div
                    key={favorite.id}
                    className="rounded-xl bg-primaryGray w-[240px] h-[220px] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <a
                        href={`/realestates/${favorite.id}`}
                        className="text-primaryOrange font-poppins font-semibold text-base no-underline break-words"
                      >
                        {favorite.title}
                      </a>
                      <p className="text-primaryBlue font-poppins font-semibold text-sm mt-2">
                        {favorite.location}
                      </p>
                    </div>
                    <div className="mt-auto">
                      <Button
                        onClick={() => this.handleRemoveFavorite(favorite.id)}
                        className="w-full"
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <Modal
            isOpen={this.state.isEditPersonalAccountModalOpen}
            onClose={this.closeEditPersonalAccountModal}
          >
            <EditPersonalAccountComponent
              client={this.state.client}
              onClose={this.closeEditPersonalAccountModal}
              onSuccess={() => window.location.reload()}
            />
          </Modal>

          <Modal
            isOpen={this.state.isAddRealEstateModalOpen}
            onClose={this.closeAddRealEstateModal}
          >
            <AddRealEstateComponent
              onSuccess={() => {
                this.closeAddRealEstateModal();
                this.componentDidMount();
              }}
              onCancel={this.closeAddRealEstateModal}
            />
          </Modal>

          <Modal
            isOpen={this.state.isReviewModalOpen}
            onClose={this.closeReviewModal}
          >
            <div className="flex flex-col items-center justify-center text-center w-full">
              <h2 className="text-2xl text-primaryBlue font-poppins font-bold mb-6">
                Leave a review
              </h2>

              {this.state.error && (
                <p className="text-red-500 text-sm mb-2">{this.state.error}</p>
              )}
              {this.state.success && (
                <p className="text-green-500 text-sm mb-2">
                  {this.state.success}
                </p>
              )}

              <Input
                name="comment"
                placeholder="Write your review..."
                value={this.state.review.comment}
                onChange={this.handleReviewInputChange}
              />

              <div className="flex justify-center gap-2 text-2xl mb-6 mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    onClick={() => this.handleStarClick(star)}
                    className={
                      star <= this.state.review.rating
                        ? "text-primaryOrange cursor-pointer"
                        : "text-gray-300 cursor-pointer"
                    }
                  >
                    ★
                  </span>
                ))}
              </div>

              <Button
                onClick={this.handleSubmitReview}
                className="bg-primaryBlue text-white font-semibold"
              >
                Submit review
              </Button>
            </div>
          </Modal>
        </div>
        <div className="flex justify-end px-10 mt-8">
          <img
            src="/illustration-profile.svg"
            alt="Illustration"
            className="max-w-[350px]"
          />
        </div>

        <Footer />
      </div>
    );
  }
}

export default PersonalAccountComponent;
