import React, { Component } from "react";
import Cookies from "js-cookie";
import AppNavbar from "./components/AppNavbar";
import Footer from "./components/Footer";

class DashboardAdmin extends Component {
  constructor(props) {
    super(props);
    this.state = {
      clients: [],
      realEstates: [],
      error: "",
      isLoading: true,
      redirect: false,
    };
  }

  async componentDidMount() {
    const role = Cookies.get("user_role");
    const id = Cookies.get("loggedInUserId");

    if (!id || role !== "admin") {
      this.setState({ redirect: true });
      return;
    }

    try {
      const [clientsRes, realEstatesRes] = await Promise.all([
        fetch("/clients/all"),
        fetch("/real_estates/all"),
      ]);

      if (!clientsRes.ok || !realEstatesRes.ok)
        throw new Error("Failed to load data");

      const clients = await clientsRes.json();
      const realEstates = await realEstatesRes.json();

      this.setState({ clients, realEstates, isLoading: false });
    } catch (error) {
      this.setState({ error: error.message, isLoading: false });
    }
  }

  async handleToggleClientStatus(client) {
    const updatedClient = {
      ...client,
      profile_status:
        client.profile_status === "active" ? "inactive" : "active",
    };

    const response = await fetch(`/clients/update/${client.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedClient),
    });

    if (response.ok) {
      this.setState((prevState) => ({
        clients: prevState.clients.map((c) =>
          c.id === client.id ? updatedClient : c
        ),
      }));
    }
  }

  async handleToggleRealEstateStatus(realEstate) {
    const updatedRealEstate = {
      ...realEstate,  //copiaza toate proprietatile din obiectul realestate in noul obiect updatedRealEstate
      status: realEstate.status === "active" ? "inactive" : "active",
    };

    const response = await fetch(`/real_estates/update/${realEstate.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedRealEstate),
    });

    if (response.ok) {
      this.setState((prevState) => ({
        realEstates: prevState.realEstates.map((r) =>
          r.id === realEstate.id ? updatedRealEstate : r
        ),
      }));
    }
  }

  render() {
    const { isLoading, error, redirect, clients, realEstates } = this.state;

    if (redirect)
      return <div className="text-center mt-10">Redirecting...</div>;

    return (
      <div className="min-h-screen flex flex-col bg-white">
        <AppNavbar className="bg-white shadow-md sticky top-0 left-0 w-full z-100"/>

        <main className="w-full max-w-6xl mx-auto px-6 pt-10 pb-20 flex-grow">
          <h1 className="text-3xl fonr-poppins font-bold text-primaryBlue mb-10">
            Admin dashboard
          </h1>

          {isLoading ? (
            <p>Loading...</p>
          ) : error ? (
            <p className="text-red-500 text-center">{error}</p>
          ) : (
            <>
              <section className="mt-12">
                <h2 className="text-xl font-semibold font-poppins text-primaryBlue mb-6 border-b pb-2">
                  Clients
                </h2>
                <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                  {clients
                    .filter((client) => client.role !== "admin")
                    .map((client) => (
                      <div
                        key={client.id}
                        className="rounded-xl bg-primaryGray w-[240px] h-[230px] p-6 shadow-md flex flex-col justify-between"
                      >
                        <div>
                          <h3 className="text-primaryOrange font-poppins font-bold text-lg mb-1">
                            {client.first_name} {client.last_name}
                          </h3>
                          <p className="text-sm font-poppins text-primaryBlue mb-1">
                            Email: {client.email}
                          </p>
                          <p className="text-sm font-poppins text-gray-600">
                            Status: {client.profile_status}
                          </p>
                        </div>
                        <button
                          onClick={() => this.handleToggleClientStatus(client)}
                          className={`w-full mt-4 py-2 rounded-full text-white text-sm font-poppins font-semibold ${
                            client.profile_status === "active"
                              ? "bg-red-500"
                              : "bg-green-500"
                          }`}
                        >
                          {client.profile_status === "active"
                            ? "DISABLE"
                            : "ENABLE"}
                        </button>
                      </div>
                    ))}
                </div>
              </section>

              <section className="mt-16">
                <h2 className="text-xl font-semibold font-poppins text-primaryBlue mb-6 border-b pb-2">
                  Real Estates
                </h2>
                <div className="flex flex-wrap justify-center gap-4 sm:gap-6">

                  {realEstates.map((re) => (
                    <div
                      key={re.id}
                      className="rounded-xl bg-primaryGray w-[240px] h-[240px] p-6 shadow-md flex flex-col justify-between"
                    >
                      <div>
                        <h3 className="text-primaryOrange font-poppins font-bold text-lg mb-1">
                          {re.title}
                        </h3>
                        <p className="text-sm font-poppins text-gray-600">
                            Status: {re.status}
                        </p>
                        <p className="text-sm font-poppins text-gray-600">{re.location}</p>
                      </div>
                      <button
                        onClick={() => this.handleToggleRealEstateStatus(re)}
                        className={`w-full mt-4 py-2 rounded-full text-white text-sm  font-poppinsfont-semibold ${
                          re.status === "active" ? "bg-red-500" : "bg-green-500"
                        }`}
                      >
                        {re.status === "active" ? "DISABLE" : "ENABLE"}
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}
        </main>

        <Footer />
      </div>
    );
  }
}

export default DashboardAdmin;
