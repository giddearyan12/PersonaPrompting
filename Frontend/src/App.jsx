import React, { useState } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;
    setLoading(true);
    setReply("");

    try {
      const res = await fetch("http://localhost:3000/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();
      setReply(data.result);
    } catch (error) {
      console.error("Error:", error);
      setReply("Something went wrong!");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
          Chat with <span className="text-blue-500">Piyush Garg</span> Persona
        </h2>

        <textarea
          rows="4"
          className="w-full border border-gray-300 rounded-lg p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button
          onClick={sendMessage}
          className={`w-full mt-3 py-2 rounded-lg text-white font-semibold transition ${
            loading ? "bg-gray-400" : "bg-blue-500 hover:bg-blue-600"
          }`}
          disabled={loading}
        >
          {loading ? "Sending..." : "Send"}
        </button>

        {reply && (
          <div className="mt-6 bg-gray-50 p-4 rounded-lg border border-gray-200">
            <strong className="block text-gray-700 mb-1">Response:</strong>
            <p className="text-gray-600">{reply}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
