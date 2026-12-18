
import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("");

    const contactData = {
      name,
      email,
      message,
    };

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(contactData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong");
      }

      setStatus("success");

      setName("");
      setEmail("");
      setMessage("");

    } catch (error) {
      console.log("Error:", error);
      setStatus(error.message || "Failed to send message");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto mt-5 bg-white p-5 rounded-2xl shadow-lg border border-gray-200">

      <div className="mb-2 flex flex-col items-center">
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-2">
          Contact us
        </h1>

        <h2 className="text-sm text-gray-500 text-center mt-2">
          Please get in touch
        </h2>

        <p className="text-sm text-gray-500 text-center mt-2">
          We'd love hear from you
        </p>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="w-full border border-gray-300 rounded-lg mb-2">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="w-full border border-gray-300 rounded-lg mb-2">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="mb-2 w-full border border-gray-300 rounded-lg p-3">
          <textarea
            className="w-full p-3 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Message"
            rows="5"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition duration-300 cursor-pointer disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send"}
        </button>

        {status === "success" && (
          <p className="text-green-600 text-center mt-3">
            Message sent successfully!
          </p>
        )}

        {status && status !== "success" && (
          <p className="text-red-600 text-center mt-3">
            {status}
          </p>
        )}

      </form>
    </div>
  );
}

export default App;
