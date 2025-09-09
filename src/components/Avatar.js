import React, { Component } from 'react';

class Avatar extends Component {
  render() {
    const {src, alt = 'Client avatar', fallback = '?', className = '',} = this.props;

    return (
      <div
        className={`w-12 h-12 rounded-full overflow-hidden bg-slate-200 flex items-center justify-center shadow-md ${className}`}
      >
        {src ? (
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover rounded-full"
          />
        ) : (
          <span className="text-xl font-semibold text-slate-500 font-poppins">
            {fallback}
          </span>
        )}
      </div>
    );
  }
}

export default Avatar;
