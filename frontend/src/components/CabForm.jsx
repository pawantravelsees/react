import React from "react";

function CabForm({ fields, onSubmit }) {
  const searchDetails = (e) => {
    e.preventDefault();
    onSubmit(); 
  };

  return (
    <form onSubmit={searchDetails} className="flex flex-col gap-3">
      {fields.map((field, index) => (
        <React.Fragment key={index}>{field}</React.Fragment>
      ))}

      <button
        type="submit"
        className="bg-blue-500 text-white py-2 px-4 rounded"
      >
        Submit
      </button>
    </form>
  );
}

export default CabForm;
