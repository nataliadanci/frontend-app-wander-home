import React, { Component } from "react";
import Input from "./components/Input";
import Button from "./components/Button";
import Cookies from "js-cookie";

class LoginComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      email: "",
      password: "",
      error: "",
      success: "",
    };
    this.handleChange = this.handleChange.bind(this);
    this.handleLogin = this.handleLogin.bind(this);
  }

  handleChange(event) {
    const { name, value } = event.target;
    this.setState({ [name]: value, error: "", success: "" });
  }

  async handleLogin() {
    const { email, password } = this.state;

    if (!email || !password) {
      this.setState({ error: "Please enter both email and password." });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      this.setState({ error: "Please enter a valid email address." });
      return;
    }

    try {
      const response = await fetch("/clients/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      if (!response.ok) {
        console.warn("Login error:", await response.text());
        throw new Error(
          "Login failed. Invalid credentials or inactive account."
        );
      }

      const data = await response.json();
      console.log("Client:", data);

      Cookies.set("loggedInUserId", data.id, {
        expires: 7,
      });

      if (data.role) {
        Cookies.set("user_role", data.role, { expires: 7 });

        if (data.role === "admin") {
          this.props.history.push("/dashboard-admin");
        } else {
          this.props.history.push("/");
        }
      } else {
        this.props.history.push("/");
      }
    } catch (error) {
      this.setState({ error: error.message, success: "" });
    }
  }

  render() {
    const { email, password, error, success } = this.state;

    return (
      <div className="flex items-center justify-center min-h-screen bg-white px-4">
        <div className="w-full max-w-md bg-white rounded-xl p-8 shadow-lg flex flex-col gap-3">
          <h2 className="text-3xl font-poppins font-bold text-center text-primaryBlue">
            Login
          </h2>

          <Input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={this.handleChange}
            autoFocus
          />
          <Input
            type="password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={this.handleChange}
          />

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          {success && (
            <p className="text-green-500 text-sm text-center">{success}</p>
          )}

          <Button
            className="w-full py-3 rounded-xl text-white bg-primaryBlue"
            onClick={this.handleLogin}
          >
            Login
          </Button>

          <p className="text-sm text-center text-[#1E1E1E] font-poppins">
            Don’t have an account yet?{" "}
            <span
              className="text-primaryOrange font-poppins font-semibold cursor-pointer"
              onClick={() => this.props.history.push("/signup")}
            >
              Sign up
            </span>
          </p>
        </div>
      </div>
    );
  }
}

export default LoginComponent;
