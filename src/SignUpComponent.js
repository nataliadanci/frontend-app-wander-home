import React, { Component } from "react";
import Input from "./components/Input";
import Button from "./components/Button";

class SignUpComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      error: "",
      success: "",
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSignUp = this.handleSignUp.bind(this);
  }

  handleChange(event) {
    const { name, value } = event.target;
    this.setState({ [name]: value, error: "", success: "" });
  }

  async handleSignUp() {
    const { firstName, lastName, email, password } = this.state;

    if (!firstName || !lastName || !email || !password) {
      this.setState({ error: "Please fill out all fields.", success: "" });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      this.setState({ error: "Please enter a valid email address." });
      return;
    }

    const passwordRegex = /^(?=.*\d).{6,}$/;
    if (!passwordRegex.test(password)) {
      this.setState({
        error:
          "Password must be at least 6 characters and contain at least one number.",
        success: "",
      });
      return;
    }

    try {
      const response = await fetch("/clients/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
          first_name: firstName,
          last_name: lastName,
        }),
      });

      if (!response.ok) {
        throw new Error("Couldn't create your account. Please try again.");
      }

      const data = await response.json();
      console.log("New client created:", data);

      this.setState({ success: "Successfully signed up!", error: "" });

      setTimeout(() => {
        this.props.history.push("/login");
      }, 1000);
    } catch (error) {
      this.setState({ error: error.message, success: "" });
    }
  }

  render() {
    const { firstName, lastName, email, password, error, success } = this.state;

    return (
      <div className="flex items-center justify-center min-h-screen bg-white px-4">
        <div className="w-full max-w-md bg-white rounded-xl p-8 shadow-lg flex flex-col gap-5">
          <div className="flex flex-col gap-3 w-full max-w-sm">
            <h2 className="text-2xl font-poppins font-bold text-center text-primaryBlue">
              Sign up
            </h2>

            <Input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={firstName}
              onChange={this.handleChange}
            />
            <Input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={lastName}
              onChange={this.handleChange}
            />
            <Input
              type="email"
              name="email"
              placeholder="Email"
              value={email}
              onChange={this.handleChange}
            />
            <Input
              type="password"
              name="password"
              placeholder="Password"
              value={password}
              onChange={this.handleChange}
            />

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}
            {success && (
              <p className="text-green-500 text-sm text-center">{success}</p>
            )}

            <p className="text-sm font-poppins text-center text-[#1E1E1E] pt-3">
              Already have an account?{" "}
              <span
                className="text-primaryOrange font-poppins font-semibold cursor-pointer"
                onClick={() => this.props.history.push("/login")}
              >
                Login
              </span>
            </p>

            <Button className="rounded-xl py-3" onClick={this.handleSignUp}>
              Create your account
            </Button>
          </div>
        </div>
      </div>
    );
  }
}

export default SignUpComponent;
