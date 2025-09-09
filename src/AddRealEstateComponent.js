import React, { Component } from "react";
import { Form, FormGroup, Label } from "reactstrap";
import Button from "./components/Button";
import Input from "./components/Input";
import Cookies from "js-cookie";

class AddRealEstateComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      title: "",
      location: "",
      description: "",
      realEstateType: "",
      imagePath: "",
      error: "",
      success: "",
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleCancel = this.handleCancel.bind(this);
  }

  handleChange(event) {
    const { name, value } = event.target;
    this.setState({ [name]: value, error: "", success: "" });
  }

  handleCancel() {
    if (this.props.onCancel) this.props.onCancel();
  }

  async handleSubmit(event) {
    event.preventDefault();
    const { title, location, description, realEstateType, imagePath } = this.state;

    if (!title || !location || !description || !realEstateType || !imagePath) {
    this.setState({ error: "All fields are required.", success: "" });
    return;
  }

    try {
      const loggedInUserId = Cookies.get("loggedInUserId");

      const response = await fetch("/real_estates/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title,
          location: location,
          description: description,
          real_estate_type: realEstateType,
          image_path: this.state.imagePath,
          owner_id: loggedInUserId,
        }),
      });

      if (!response.ok) throw new Error("Failed to add real estate.");
      this.setState({ success: "Real estate added successfully!", error: "" });

      setTimeout(() => {
        if (this.props.onSuccess) this.props.onSuccess(); 
      }, 1000);
    } catch (error) {
      this.setState({ error: error.message });
    }
  }

  render() {
    const { title, location, description, realEstateType, error, success } =
      this.state;

    return (
      <div className="w-full max-w-2xl p-6 font-poppins space-y-5">
        <Form
          onSubmit={this.handleSubmit}
        >
          <h2 className="text-2xl text-primaryBlue font-bold text-center mb-4">
          Add your home 
        </h2>
          <FormGroup>
            <Label for="title">Title</Label>
            <Input
              type="text"
              name="title"
              id="title"
              value={title}
              onChange={this.handleChange}
              autoComplete="title"
            />
          </FormGroup>

          <FormGroup>
            <Label for="location">Location</Label>
            <Input
              type="text"
              name="location"
              id="location"
              value={location}
              onChange={this.handleChange}
              autoComplete="location"
            />
          </FormGroup>

          <FormGroup>
            <Label for="description" >Description</Label>
            <Input
              type="textarea"
              name="description"
              id="description"
              value={description}
              onChange={this.handleChange}
            />
          </FormGroup>

          <FormGroup>
            <Label for="realEstateType">Type</Label>
            <Input
              type="text"
              name="realEstateType"
              id="realEstateType"
              value={realEstateType}
              onChange={this.handleChange}
              placeholder="e.g. Apartment, House..."
              autoComplete="realEstateType"
            />
          </FormGroup>
          <FormGroup>
            <Label for="imagePath">Select image</Label>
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
            <Button
              type="submit"
              className="bg-primaryBlue text-white"
              onClick={this.handleSubmit}
            >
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

export default AddRealEstateComponent;
