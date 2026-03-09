import React from "react";
import "./CustomCheckbox.css";

function CustomCheckbox(props) {
  return (
    <label class="checkboxContainer">
      <input type="checkbox" />
      <span class="checkmark"></span>
    </label>
  );
}

export default CustomCheckbox;
