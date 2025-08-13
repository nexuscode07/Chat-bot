// import React, { useState } from "react";
// import {
//   Plus,
//   MessageSquare,
//   Library,
//   Search,
//   Settings,
//   SunMoon,
//   UserCircle,
// } from "lucide-react";
// import "./index.css"; // Make sure Tailwind is configured
// import { url } from "./index.js"; // Your API endpoint

// const App = () => {
//   const [chats, setChats] = useState([
//     "DeepSeek API Overview",
//     "Leave and Attendance API",
//     "Image comparison request",
//   ]);
//   const [selectedChat, setSelectedChat] = useState(null);
//   const [input, setInput] = useState("");
//   const [result, setResult] = useState("");

//   const handleNewChat = () => {
//     const newTitle = `New Chat ${chats.length + 1}`;
//     setChats([newTitle, ...chats]);
//     setSelectedChat(newTitle);
//     setResult("");
//   };

//   const askQuestion = async (questionText) => {
//     const payload = {
//       contents: [
//         {
//           parts: [
//             {
//               text: questionText,
//             },
//           ],
//         },
//       ],
//     };

//     try {
//       const response = await fetch(url, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const data = await response.json();

//       const answer =
//         data?.candidates?.[0]?.content?.parts?.[0]?.text ||
//         data?.answer ||
//         "No response text found.";
//       setResult(answer);
//     } catch (error) {
//       console.error("Fetch error:", error);
//       setResult("❌ Something went wrong while fetching response.");
//       console.log(url)
//     }
//   };

//   const handleSend = () => {
//     if (input.trim()) {
//       setSelectedChat(input.trim());
//       setChats([input.trim(), ...chats]);
//       askQuestion(input.trim());
//       setInput("");
//     }
//   };

//   return (
//     <div className="flex h-screen bg-zinc-900 text-white">
//       {/* Sidebar */}
//       <div className="w-64 border-r border-zinc-700 p-4 flex flex-col">
//         <h1 className="text-xl font-bold mb-4">ChatGPT</h1>
//         <button
//           onClick={handleNewChat}
//           className="flex items-center gap-2 text-sm text-white bg-zinc-800 hover:bg-zinc-700 px-3 py-2 rounded mb-4"
//         >
//           <Plus size={18} />
//           New chat
//         </button>

//         <div className="mb-4">
//           <div className="text-zinc-400 uppercase text-xs mb-2">Chats</div>
//           <div className="space-y-2 overflow-y-auto max-h-[300px]">
//             {chats.map((chat, index) => (
//               <button
//                 key={index}
//                 onClick={() => setSelectedChat(chat)}
//                 className={`w-full text-left px-3 py-2 rounded text-sm ${
//                   selectedChat === chat
//                     ? "bg-zinc-700 text-white"
//                     : "hover:bg-zinc-800 text-zinc-300"
//                 }`}
//               >
//                 {chat}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="mt-auto space-y-3 text-sm text-zinc-400">
//           <div className="flex items-center gap-2 cursor-pointer hover:text-white">
//             <Library size={18} /> Library
//           </div>
//           <div className="flex items-center gap-2 cursor-pointer hover:text-white">
//             <UserCircle size={18} /> Profile
//           </div>
//           <div className="flex items-center gap-2 cursor-pointer hover:text-white">
//             <SunMoon size={18} /> Dark/Light
//           </div>
//           <div className="flex items-center gap-2 cursor-pointer hover:text-white">
//             <Settings size={18} /> Settings
//           </div>
//         </div>
//       </div>

//       {/* Main Chat Area */}
//       <div className="flex-1 flex flex-col justify-between p-6">
//         <div className="text-center mb-4">
//           <h2 className="text-2xl font-semibold">
//             {selectedChat || "What can I help with?"}
//           </h2>
//         </div>

//         <div className="flex-1 bg-zinc-800 p-4 rounded-lg overflow-y-auto mb-4">
//           <div className="whitespace-pre-wrap">{result}</div>
//         </div>

//         <div className="flex justify-center">
//           <div className="w-full max-w-2xl">
//             <input 
//       type="text"
//       placeholder="Ask anything..."
//       value={input}
//       onChange={(e) => setInput(e.target.value)}
//       onKeyDown={(e) => e.key === "Enter" && handleSend()}
//       className="w-full px-4 py-3 rounded-lg bg-zinc-800 text-white focus:outline-none"
//     />
//             <div className="mt-2 text-sm text-zinc-400">+ Tools</div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;


import React, { useState } from "react";
import {
  Plus,
  Library,
  Settings,
  SunMoon,
  UserCircle,
} from "lucide-react";
import "./index.css";
import { url } from "./index.js"; // Your API details

const App = () => {
  const [chats, setChats] = useState([
    "DeepSeek API Overview",
    "Leave and Attendance API",
    "Image comparison request",
  ]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleNewChat = () => {
    const newTitle = `New Chat ${chats.length + 1}`;
    setChats([newTitle, ...chats]);
    setSelectedChat(newTitle);
    setResult("");
  };

  const askQuestion = async (questionText) => {
    const payload = {
      contents: [
        {
          parts: [{ text: questionText }],
        },
      ],
    };

    try {
      setLoading(true);
      console.log("🔹 Sending request to:", url);
      console.log("🔹 Payload:", payload);
const response = await fetch(url, {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(payload),
});

      console.log("🔹 Response status:", response.status);

      if (!response.ok) {
        const errText = await response.text();
        console.error("❌ API Error Response:", errText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("✅ API Response Data:", data);

      const answer =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        data?.answer ||
        "No response text found.";
      setResult(answer);
    } catch (error) {
      console.error("❌ Fetch error:", error);
      setResult("❌ Something went wrong while fetching response.");
    } finally {
      setLoading(false);
    }
  };

  const handleSend = () => {
    if (input.trim()) {
      setSelectedChat(input.trim());
      setChats([input.trim(), ...chats]);
      askQuestion(input.trim());
      setInput("");
    }
  };

  return (
    <div className="flex h-screen bg-zinc-900 text-white">
      {/* Sidebar */}
      <div className="w-64 border-r border-zinc-700 p-4 flex flex-col">
        <h1 className="text-xl font-bold mb-4">Chat App</h1>
        <button
          onClick={handleNewChat}
          className="flex items-center gap-2 text-sm text-white bg-zinc-800 hover:bg-zinc-700 px-3 py-2 rounded mb-4"
        >
          <Plus size={18} />
          New chat
        </button>

        <div className="mb-4">
          <div className="text-zinc-400 uppercase text-xs mb-2">Chats</div>
          <div className="space-y-2 overflow-y-auto max-h-[300px]">
            {chats.map((chat, index) => (
              <button
                key={index}
                onClick={() => setSelectedChat(chat)}
                className={`w-full text-left px-3 py-2 rounded text-sm ${
                  selectedChat === chat
                    ? "bg-zinc-700 text-white"
                    : "hover:bg-zinc-800 text-zinc-300"
                }`}
              >
                {chat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-auto space-y-3 text-sm text-zinc-400">
          <div className="flex items-center gap-2 cursor-pointer hover:text-white">
            <Library size={18} /> Library
          </div>
          <div className="flex items-center gap-2 cursor-pointer hover:text-white">
            <UserCircle size={18} /> Profile
          </div>
          <div className="flex items-center gap-2 cursor-pointer hover:text-white">
            <SunMoon size={18} /> Dark/Light
          </div>
          <div className="flex items-center gap-2 cursor-pointer hover:text-white">
            <Settings size={18} /> Settings
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col justify-between p-6">
        <div className="text-center mb-4">
          <h2 className="text-2xl font-semibold">
            {selectedChat || "What can I help with?"}
          </h2>
        </div>

        <div className="flex-1 bg-zinc-800 p-4 rounded-lg overflow-y-auto mb-4">
          {loading ? <div>⏳ Loading...</div> : <div className="whitespace-pre-wrap">{result}</div>}
        </div>

        <div className="flex justify-center">
          <div className="w-full max-w-2xl">
            <input
              type="text"
              placeholder="Ask anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="w-full px-4 py-3 rounded-lg bg-zinc-800 text-white focus:outline-none"
            />
            <div className="mt-2 text-sm text-zinc-400">+ Tools</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
