import React, { Component } from 'react';

class Input extends Component {
  render() {
    const { type = "text", name, placeholder, value, onChange, readOnly } = this.props;

    return (
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        readOnly={readOnly}
        className="w-full bg-[#F2F2F2] text-black font-semibold font-poppins px-4 py-3 rounded-xl outline-none placeholder:text-[#C4C4C4]"
      />
    );
  }
}

export default Input;
