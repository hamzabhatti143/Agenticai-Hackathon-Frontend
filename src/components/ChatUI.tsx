// "use client";
// import { useState } from "react";

// export default function ChatUI() {
//   const [input, setInput] = useState("");
//   const [messages, setMessages] = useState<{role: string, content: string}[]>([]);

//   const sendMessage = async () => {
//     if (!input) return;

//     const res = await fetch("/api/ask", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ message: input })
//     });

//     const data = await res.json();

//     setMessages([...messages, { role: "user", content: input }, { role: "assistant", content: data.content }]);
//     setInput("");
//   };

//   return (
//     <div className="p-6 max-w-lg mx-auto">
//       <div className="border rounded-lg p-4 h-96 overflow-y-auto bg-gray-50">
//         {messages.map((msg, idx) => (
//           <div key={idx} className={`mb-2 ${msg.role === "user" ? "text-blue-600" : "text-green-600"}`}>
//             <strong>{msg.role}:</strong> {msg.content}
//           </div>
//         ))}
//       </div>
//       <div className="mt-4 flex">
//         <input
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           className="flex-1 border rounded-l px-3 py-2"
//           placeholder="Type your message..."
//         />
//         <button
//           onClick={sendMessage}
//           className="bg-blue-600 text-white px-4 py-2 rounded-r"
//         >
//           Send
//         </button>
//       </div>
//     </div>
//   );
// }

"use client";
import { useState } from "react";
import { FaCircleArrowUp } from "react-icons/fa6";

export default function ChatUI() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: string; content: string }[]>(
    []
  );

  const sendMessage = async () => {
    if (!input) return;

    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });

    const data = await res.json();

    setMessages((prev) => [
      ...prev,
      { role: "user", content: input },
      { role: "assistant", content: data.reply }, // ✅ "reply" use karo
    ]);

    setInput("");
  };

  return (
    <div className="w-[70%] rounded-xl p-4 bg-[linear-gradient(90deg,rgba(6,11,40,0.74)_0%,rgba(10,14,35,0.71)_100%)]">
      <div className="fixed bottom-8 left-[800px] -translate-x-1/2 w-full max-w-xl px-4">
        <div className="space-y-3 mb-6 h-96 overflow-y-auto">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`p-3 rounded-lg max-w-[80%] ${
                msg.role === "user" ? "text-white ml-auto" : "text-white shadow"
              }`}
            >
              {msg.content}
            </div>
          ))}
        </div>
        <div className="relative">
          <input
            type="text"
            placeholder="Ask Your Query"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault(); // default form submit ko rokne ke liye
                sendMessage();
              }
            }}
            className="bg-white w-full pl-6 pr-12 py-4 rounded-full shadow-md focus:outline-none"
          />
          <button
            onClick={sendMessage}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-600 text-2xl"
          >
            <FaCircleArrowUp />
          </button>
        </div>
      </div>
    </div>
  );
}
