import React, { Component } from 'react';
import { withRouter } from 'react-router-dom';
import Cookies from 'js-cookie';

class SignUpButton extends Component {
  constructor(props) {
    super(props);
    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    const { redirectIfLoggedIn } = this.props;
    const loggedInUserId = Cookies.get("loggedInUserId");

    if (redirectIfLoggedIn && loggedInUserId) {
      this.props.history.push("/profile");
    } else {
      this.props.history.push("/signup");
    }
  }

  render() {
    const { children = 'Sign up', className = '' } = this.props;

    return (
      <button
        onClick={this.handleClick}
        className={`bg-primaryBlue font-poppins font-semibold px-4 py-2 rounded-full ${className}`}
      >
        {children}
      </button>
    );
  }
}

export default withRouter(SignUpButton);
