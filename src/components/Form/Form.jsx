import { useState } from "react";

import PropTypes from "prop-types";

Form.propTypes = {
  onSubmit: PropTypes.func.isRequired,
};

export default function Form({ onSubmit }) {
  const [value, setValue] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(value);
    setValue("");
  };
  return (
    <form onSubmit={handleSubmit}>
      <button type="submit">Search</button>

      <input
        type="text"
        placeholder="What do yo want to search"
        name="search"
        value={value}
        required
        autoFocus
        onChange={(e) => setValue(e.target.value)}
      />
    </form>
  );
}
