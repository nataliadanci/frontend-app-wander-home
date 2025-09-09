import React, { Component } from 'react';
import { withRouter } from 'react-router-dom';

class LoginButton extends Component {
  constructor(props) {
    super(props);
    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    this.props.history.push('/login');
  }

  render() {
    const { children = 'Login', className = '' } = this.props;

    return (
      <button
        onClick={this.handleClick}
        className={`bg-primaryBlue font-poppins font-semibold text-white px-4 py-2 rounded-full ${className}`}
      >
        {children}
      </button>
    );
  }
}

export default withRouter(LoginButton);
