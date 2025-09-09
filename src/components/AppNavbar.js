import React, { Component } from "react";
import { Link } from "react-router-dom";
import LoginButton from "./LoginButton";
import SignUpButton from "./SignUpButton";
import SignOutButton from "./SignOutButton";
import Cookies from "js-cookie";
import Avatar from "./Avatar";

class AppNavbar extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoggedIn: Cookies.get("loggedInUserId") ? true : false,
      clientImagePath: null,
    };
  }

  componentDidMount() {
    const loggedInUserId = Cookies.get("loggedInUserId");
    if (loggedInUserId) {
      fetch(`/clients/id/${loggedInUserId}`)
        .then((res) => res.json())
        .then((data) => this.setState({ clientImagePath: data.image_path }))
        .catch((err) => console.error("Error loading client data", err));
    }

    this.interval = setInterval(this.checkLoginStatus, 500);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  checkLoginStatus = () => {
    const isLoggedIn = !!Cookies.get("loggedInUserId");
    if (isLoggedIn !== this.state.isLoggedIn) {
      this.setState({ isLoggedIn });
    }
  };

  render() {
    const { className = "" } = this.props;
    const { isLoggedIn } = this.state;

    return (
      <div
        className={`w-full flex items-center justify-between px-10 py-6 ${className}`}
      >
        <div className="flex items-center gap-6">
          <Link to="/">
            <img src="/logo.png" alt="wanderhome" className="h-10" />
          </Link>

          <Link
            to="/help"
            className="text-primaryBlue font-poppins font-semibold no-underline"
          >
            How it works
          </Link>
        </div>

        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <Link to="/profile">
                <Avatar
                  src={this.state.clientImagePath || "/default-avatar.jpg"}
                />
              </Link>
              <SignOutButton />
            </div>
          ) : (
            <>
              <LoginButton />
              <SignUpButton className="text-white" />
            </>
          )}
        </div>
      </div>
    );
  }
}
export default AppNavbar;
