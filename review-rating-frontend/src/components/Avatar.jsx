import React from "react";

/** Avatar shows single-letter initial in a rounded background */
const Avatar = ({ name = "" }) => {
  const initial = name ? name.trim()[0].toUpperCase() : "U";
  return <div className="avatar">{initial}</div>;
};

export default Avatar;
