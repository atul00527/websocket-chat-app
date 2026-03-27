import React from "react";

const users = [
  { id: 1, name: "Rahul", lastMsg: "Hey bro!", time: "10:30 AM" },
  { id: 2, name: "Anjali", lastMsg: "Project done?", time: "9:15 AM" },
  { id: 3, name: "Rohit", lastMsg: "Call me", time: "Yesterday" },
];

const messages = [
  { id: 1, text: "Hello!", sender: "other" },
  { id: 2, text: "Hi, how are you?", sender: "me" },
  { id: 3, text: "I am good. Working on React UI", sender: "other" },
];

function App() {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-1/3 bg-gray-800 text-white p-4 overflow-y-auto">
        <h2 className="text-2xl font-bold mb-4">Chats</h2>
        {users.map((user) => (
          <div
            key={user.id}
            className="flex items-center p-3 hover:bg-gray-700 rounded-lg cursor-pointer mb-2"
          >
            <div className="w-10 h-10 flex items-center justify-center bg-indigo-500 rounded-full mr-3">
              {user.name[0]}
            </div>
            <div className="flex-1">
              <h4 className="font-semibold">{user.name}</h4>
              <p className="text-sm text-gray-300">{user.lastMsg}</p>
            </div>
            <span className="text-xs">{user.time}</span>
          </div>
        ))}
      </div>

      {/* Chat Window */}
      <div className="w-2/3 flex flex-col bg-gray-100">
        <div className="bg-green-700 text-white p-4 font-bold">Rahul</div>

        <div className="flex-1 p-4 overflow-y-auto">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`max-w-xs p-3 rounded-2xl mb-3 ${
                msg.sender === "me" ? "bg-green-200 ml-auto" : "bg-white"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        <div className="flex p-3 bg-white">
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 border rounded-full px-4 py-2 outline-none"
          />
          <button className="ml-3 bg-green-700 text-white px-6 rounded-full">
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
