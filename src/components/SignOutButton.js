import React, { Component } from 'react';
import { withRouter } from 'react-router-dom';
import Cookies from 'js-cookie';

class SignOutButton extends Component {
  constructor(props) {
    super(props);
    this.handleSignOut = this.handleSignOut.bind(this);
  }

  handleSignOut() {
    Cookies.remove('loggedInUserId');
    this.props.history.push('/');
  }

  render() {
    const { children = 'Sign out', className = '' } = this.props;

    return (
      <button
        onClick={this.handleSignOut}
        className={`bg-primaryBlue font-poppins font-semibold text-white px-4 py-2 rounded-full ${className}`}
      >
        {children}
      </button>
    );
  }
}

export default withRouter(SignOutButton);
