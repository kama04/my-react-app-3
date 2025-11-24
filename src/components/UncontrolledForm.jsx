import { useRef } from "react";

export default function UncontrolledForm() {
  const nameRef = useRef();
  const messageRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = nameRef.current.value;
    const message = messageRef.current.value;

    alert(`Message sent!\nName: ${name}\nMessage: ${message}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border p-4 rounded mb-4 shadow-sm"
    >
      <h2 className="mb-3">Uncontrolled Contact Form</h2>

      <div className="mb-3">
        <label className="form-label">Your Name:</label>
        <input ref={nameRef} className="form-control" placeholder="Enter name" />
      </div>

      <div className="mb-3">
        <label className="form-label">Your Message:</label>
        <textarea
          ref={messageRef}
          className="form-control"
          placeholder="Enter message"
        />
      </div>

      <button type="submit" className="btn btn-success w-100">
        Send
      </button>
    </form>
  );
}
