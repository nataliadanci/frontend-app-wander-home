import React, { Component } from "react";
import { Form, FormGroup, Label } from "reactstrap";
import Button from "./components/Button";
import Input from "./components/Input";
import Cookies from "js-cookie";

class EditPersonalAccountComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      first_name: props.client?.first_name || "",
      last_name: props.client?.last_name || "",
      description: props.client?.description || "",
      email: props.client?.email || "",
      phone: props.client?.phone || "",
      new_password: "",
      imagePath: "",
      error: "",
      success: "",
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleCancel = this.handleCancel.bind(this);
  }

  handleChange(event) {
    const { name, value, files } = event.target;
    if (name === "image" && files?.[0]) {
      const file = files[0];
      const path = `/${file.name}`;
      this.setState({ image_path: path });
    } else {
      this.setState({ [name]: value, error: "", success: "" });
    }
  }

  handleCancel() {
    if (this.props.onCancel) this.props.onCancel();
  }

  async handleSubmit(event) {
    event.preventDefault();

    const loggedInUserId = Cookies.get("loggedInUserId");

    try {
      const response = await fetch(`/clients/update/${loggedInUserId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          first_name: this.state.first_name,
          last_name: this.state.last_name,
          description: this.state.description,
          email: this.state.email,
          phone: this.state.phone,
          ...(this.state.new_password //se trimite spre backend doar daca campul este completat si previne sa nu se trimita o varianta null
            ? { password: this.state.new_password }
            : {}),
          image_path: this.state.imagePath,
        }),
      });

      if (!response.ok) throw new Error("Failed to update profile.");
      this.setState({ success: "Profile updated!", error: "" });

      setTimeout(() => {
        if (this.props.onSuccess) this.props.onSuccess();
      }, 1000);
    } catch (error) {
      this.setState({ error: error.message });
    }
  }

  render() {
    const {
      first_name,
      last_name,
      email,
      phone,
      new_password,
      error,
      success,
    } = this.state;

    return (
      <div className="w-full max-w-2xl p-6 font-poppins space-y-6 max-h-[80vh] overflow-y-auto overflow-x-hidden">

        <Form onSubmit={this.handleSubmit}>
          <h2 className="text-2xl text-primaryBlue font-bold text-center mb-4">
            Edit profile
          </h2>

          <FormGroup>
            <Label for="first_name">First name</Label>
            <Input
              type="text"
              name="first_name"
              id="first_name"
              value={first_name}
              onChange={this.handleChange}
              autoComplete="first_name"
            />
          </FormGroup>

          <FormGroup>
            <Label for="last_name">Last name</Label>
            <Input
              type="text"
              name="last_name"
              id="last_name"
              value={last_name}
              onChange={this.handleChange}
              autoComplete="last_name"
            />
          </FormGroup>

          <FormGroup>
            <Label for="description">Description</Label>
            <Input
              type="textarea"
              name="description"
              id="description"
              value={this.state.description}
              onChange={this.handleChange}
            />
          </FormGroup>

          <FormGroup>
            <Label for="email">Email</Label>
            <Input
              type="email"
              name="email"
              id="email"
              value={email}
              onChange={this.handleChange}
              autoComplete="email"
            />
          </FormGroup>

          <FormGroup>
            <Label for="phone">Phone number</Label>
            <Input
              type="text"
              name="phone"
              id="phone"
              value={phone}
              onChange={this.handleChange}
              autoComplete="phone"
            />
          </FormGroup>

          <FormGroup>
            <Label for="new_password">New password</Label>
            <Input
              type="password"
              name="new_password"
              id="new_password"
              value={new_password}
              onChange={this.handleChange}
              autoComplete="new-password"
            />
          </FormGroup>

          <FormGroup>
            <Label for="profileImage">Select profile image</Label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const path = `/${file.name}`;
                  this.setState({ imagePath: path });
                }
              }}
            />

            <Input
              type="text"
              name="imagePath"
              id="imagePath"
              value={this.state.imagePath}
              readOnly
              className="mt-2"
            />
          </FormGroup>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          {success && (
            <p className="text-green-500 text-sm text-center">{success}</p>
          )}

          <div className="flex justify-center gap-4 mt-4">
            <Button type="submit" className="bg-primaryBlue text-white">
              Save
            </Button>
            <Button
              type="button"
              onClick={this.handleCancel}
              className="bg-primaryBlue text-white"
            >
              Cancel
            </Button>
          </div>
        </Form>
      </div>
    );
  }
}

export default EditPersonalAccountComponent;
