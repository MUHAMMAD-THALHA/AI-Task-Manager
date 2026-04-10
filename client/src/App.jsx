// // // // // import { useState } from "react";
// // // // // import { runTask } from "./services/api";

// // // // // function App() {
// // // // //   const [text, setText] = useState("");
// // // // //   const [result, setResult] = useState("");

// // // // //   const handleSubmit = async () => {
// // // // //     const res = await runTask("summary", text);
// // // // //     setResult(res.result);
// // // // //   };

// // // // //   return (
// // // // //     <div style={{ padding: 20 }}>
// // // // //       <h1>AI Task Manager</h1>

// // // // //       <textarea
// // // // //         rows="6"
// // // // //         cols="50"
// // // // //         value={text}
// // // // //         onChange={(e) => setText(e.target.value)}
// // // // //       />

// // // // //       <br />

// // // // //       <button onClick={handleSubmit}>Summarize</button>

// // // // //       <h3>Result:</h3>
// // // // //       <p>{result}</p>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // export default App;


// // // // import { useState } from "react";
// // // // import { runTask } from "./services/api";

// // // // function App() {
// // // //   const [text, setText] = useState("");
// // // //   const [type, setType] = useState("summary");
// // // //   const [result, setResult] = useState("");
// // // //   const [loading, setLoading] = useState(false);

// // // //   const handleSubmit = async () => {
// // // //     setLoading(true);
// // // //     setResult("");

// // // //     try {
// // // //       const res = await runTask(type, text);
// // // //       setResult(res.result);
// // // //     } catch (err) {
// // // //       setResult("Error calling backend");
// // // //     }

// // // //     setLoading(false);
// // // //   };

// // // //   return (
// // // //     <div style={styles.container}>
// // // //       <div style={styles.card}>
// // // //         <h1 style={styles.title}>AI Task Manager 🚀</h1>

// // // //         <p style={styles.subtitle}>
// // // //           Hello, I'm Muhammad Thalha. Backend LLM Intern Journey 💡
// // // //         </p>

// // // //         {/* Task selector */}
// // // //         <select
// // // //           style={styles.select}
// // // //           value={type}
// // // //           onChange={(e) => setType(e.target.value)}
// // // //         >
// // // //           <option value="summary">Summary</option>
// // // //           <option value="email">Email</option>
// // // //           <option value="report">Report</option>
// // // //         </select>

// // // //         {/* Input */}
// // // //         <textarea
// // // //           style={styles.textarea}
// // // //           rows="6"
// // // //           value={text}
// // // //           onChange={(e) => setText(e.target.value)}
// // // //           placeholder="Enter your text..."
// // // //         />

// // // //         {/* Button */}
// // // //         <button
// // // //           style={styles.button}
// // // //           onClick={handleSubmit}
// // // //           disabled={loading}
// // // //         >
// // // //           {loading ? "Thinking..." : "Run AI Task"}
// // // //         </button>

// // // //         {/* Result */}
// // // //         <div style={styles.resultBox}>
// // // //           <h3>Result</h3>
// // // //           <p>{result}</p>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // // const styles = {
// // // //   container: {
// // // //     minHeight: "100vh",
// // // //     display: "flex",
// // // //     justifyContent: "center",
// // // //     alignItems: "center",
// // // //     background: "linear-gradient(135deg, #0f172a, #1e293b)",
// // // //     fontFamily: "Arial",
// // // //   },

// // // //   card: {
// // // //     width: "600px",
// // // //     padding: "25px",
// // // //     borderRadius: "16px",
// // // //     background: "#111827",
// // // //     color: "white",
// // // //     boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
// // // //   },

// // // //   title: {
// // // //     marginBottom: "10px",
// // // //   },

// // // //   subtitle: {
// // // //     fontSize: "14px",
// // // //     color: "#9ca3af",
// // // //     marginBottom: "20px",
// // // //   },

// // // //   select: {
// // // //     width: "100%",
// // // //     padding: "10px",
// // // //     marginBottom: "10px",
// // // //     borderRadius: "8px",
// // // //   },

// // // //   textarea: {
// // // //     width: "100%",
// // // //     padding: "10px",
// // // //     borderRadius: "8px",
// // // //     marginBottom: "10px",
// // // //   },

// // // //   button: {
// // // //     width: "100%",
// // // //     padding: "10px",
// // // //     background: "#3b82f6",
// // // //     color: "white",
// // // //     border: "none",
// // // //     borderRadius: "8px",
// // // //     cursor: "pointer",
// // // //   },

// // // //   resultBox: {
// // // //     marginTop: "20px",
// // // //     padding: "10px",
// // // //     background: "#1f2937",
// // // //     borderRadius: "8px",
// // // //   },
// // // // };

// // // // export default App;

// // // import { useState } from "react";
// // // import { runTask } from "./services/api";

// // // function App() {
// // //   const [messages, setMessages] = useState([]);
// // //   const [input, setInput] = useState("");
// // //   const [loading, setLoading] = useState(false);

// // //   const sendMessage = async () => {
// // //     if (!input.trim()) return;

// // //     const userMessage = {
// // //       role: "user",
// // //       text: input,
// // //     };

// // //     const updatedMessages = [...messages, userMessage];
// // //     setMessages(updatedMessages);
// // //     setInput("");
// // //     setLoading(true);

// // //     try {
// // //       const res = await runTask("summary", input);

// // //       const aiMessage = {
// // //         role: "ai",
// // //         text: res.result,
// // //       };

// // //       setMessages([...updatedMessages, aiMessage]);
// // //     } catch (err) {
// // //       setMessages([
// // //         ...updatedMessages,
// // //         { role: "ai", text: "Error connecting to AI" },
// // //       ]);
// // //     }

// // //     setLoading(false);
// // //   };

// // //   return (
// // //     <div style={styles.container}>
// // //       <div style={styles.chatBox}>
// // //         <h2 style={styles.title}>AI Task Manager Chat 🤖</h2>

// // //         <div style={styles.messages}>
// // //           {messages.map((msg, i) => (
// // //             <div
// // //               key={i}
// // //               style={{
// // //                 ...styles.message,
// // //                 alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
// // //                 background:
// // //                   msg.role === "user" ? "#3b82f6" : "#1f2937",
// // //               }}
// // //             >
// // //               {msg.text}
// // //             </div>
// // //           ))}

// // //           {loading && (
// // //             <div style={styles.typing}>AI is thinking...</div>
// // //           )}
// // //         </div>

// // //         <div style={styles.inputBox}>
// // //           <input
// // //             style={styles.input}
// // //             value={input}
// // //             onChange={(e) => setInput(e.target.value)}
// // //             placeholder="Ask something..."
// // //           />

// // //           <button style={styles.button} onClick={sendMessage}>
// // //             Send
// // //           </button>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // const styles = {
// // //   container: {
// // //     height: "100vh",
// // //     display: "flex",
// // //     justifyContent: "center",
// // //     alignItems: "center",
// // //     background: "#0f172a",
// // //     fontFamily: "Arial",
// // //   },

// // //   chatBox: {
// // //     width: "600px",
// // //     height: "80vh",
// // //     display: "flex",
// // //     flexDirection: "column",
// // //     background: "#111827",
// // //     borderRadius: "16px",
// // //     padding: "15px",
// // //     color: "white",
// // //   },

// // //   title: {
// // //     textAlign: "center",
// // //     marginBottom: "10px",
// // //   },

// // //   messages: {
// // //     flex: 1,
// // //     overflowY: "auto",
// // //     display: "flex",
// // //     flexDirection: "column",
// // //     gap: "10px",
// // //     padding: "10px",
// // //   },

// // //   message: {
// // //     maxWidth: "70%",
// // //     padding: "10px",
// // //     borderRadius: "10px",
// // //     color: "white",
// // //   },

// // //   typing: {
// // //     fontSize: "12px",
// // //     color: "#9ca3af",
// // //   },

// // //   inputBox: {
// // //     display: "flex",
// // //     gap: "10px",
// // //     marginTop: "10px",
// // //   },

// // //   input: {
// // //     flex: 1,
// // //     padding: "10px",
// // //     borderRadius: "8px",
// // //     border: "none",
// // //   },

// // //   button: {
// // //     padding: "10px 15px",
// // //     background: "#3b82f6",
// // //     color: "white",
// // //     border: "none",
// // //     borderRadius: "8px",
// // //     cursor: "pointer",
// // //   },
// // // };

// // // export default App;

// // import { useState } from "react";
// // import { runTask } from "./services/api";
// // import { Send, Paperclip, Mic, Bell, Settings, Moon } from "lucide-react";

// // export default function TaskMind() {
// //   const [messages, setMessages] = useState([
// //     {
// //       role: "ai",
// //       text: "Hello! I am Task Mind 🤖 How can I help you today?",
// //       time: new Date().toLocaleTimeString(),
// //     },
// //   ]);

// //   const [input, setInput] = useState("");
// //   const [loading, setLoading] = useState(false);

// //   const sendMessage = async () => {
// //     if (!input.trim()) return;

// //     const userMsg = {
// //       role: "user",
// //       text: input,
// //       time: new Date().toLocaleTimeString(),
// //     };

// //     setMessages((prev) => [...prev, userMsg]);
// //     const currentInput = input;
// //     setInput("");
// //     setLoading(true);

// //     try {
// //       const res = await runTask("summary", currentInput);

// //       const aiMsg = {
// //         role: "ai",
// //         text: res.result,
// //         time: new Date().toLocaleTimeString(),
// //       };

// //       setMessages((prev) => [...prev, aiMsg]);
// //     } catch (err) {
// //       setMessages((prev) => [
// //         ...prev,
// //         {
// //           role: "ai",
// //           text: "Error: AI service not responding",
// //           time: new Date().toLocaleTimeString(),
// //         },
// //       ]);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div className="h-screen w-full bg-[#0B0F1A] text-white grid grid-cols-[260px_1fr_300px]">
// //       <div className="bg-[#0F172A] border-r border-white/10 p-4 flex flex-col justify-between">
// //         <div>
// //           <h1 className="text-xl font-bold mb-6">Task Mind</h1>
// //           <nav className="space-y-3 text-sm">
// //             <p className="opacity-60">Dashboard</p>
// //             <p className="bg-blue-500/20 text-blue-300 p-2 rounded-lg">AI Workspace</p>
// //             <p className="opacity-60">Smart Tasks</p>
// //             <p className="opacity-60">Task Matrix</p>
// //             <p className="opacity-60">Settings</p>
// //           </nav>
// //         </div>

// //         <div className="text-center opacity-60 text-xs">
// //           🤖
// //           <p>Task Mind AI</p>
// //         </div>
// //       </div>

// //       <div className="flex flex-col">
// //         <div className="flex items-center justify-between p-4 border-b border-white/10">
// //           <p className="text-sm opacity-70">Welcome Back, John 👋</p>

// //           <div className="flex items-center gap-3">
// //             <input
// //               placeholder="Search..."
// //               className="bg-white/5 px-3 py-1 rounded-full text-sm outline-none"
// //             />
// //             <Bell size={18} />
// //             <Settings size={18} />
// //             <Moon size={18} />
// //           </div>
// //         </div>

// //         <div className="flex-1 overflow-y-auto p-6 space-y-4">
// //           {messages.map((msg, i) => (
// //             <div
// //               key={i}
// //               className={`flex flex-col max-w-[70%] p-3 rounded-xl text-sm backdrop-blur-md border border-white/10 ${
// //                 msg.role === "user"
// //                   ? "ml-auto bg-blue-500/20"
// //                   : "mr-auto bg-white/5"
// //               }`}
// //             >
// //               <p>{msg.text}</p>
// //               <span className="text-[10px] opacity-50 mt-1">
// //                 {msg.time}
// //               </span>
// //             </div>
// //           ))}

// //           {loading && (
// //             <p className="text-xs opacity-60">Task Mind is thinking...</p>
// //           )}

// //           <div className="flex gap-2 flex-wrap pt-4">
// //             {["Summarize data", "Generate report", "Write email"].map(
// //               (t, i) => (
// //                 <button
// //                   key={i}
// //                   onClick={() => setInput(t)}
// //                   className="text-xs bg-white/5 px-3 py-1 rounded-full hover:bg-white/10"
// //                 >
// //                   {t}
// //                 </button>
// //               )
// //             )}
// //           </div>
// //         </div>

// //         <div className="p-4 border-t border-white/10 flex items-center gap-2">
// //           <Paperclip size={18} className="opacity-60" />
// //           <Mic size={18} className="opacity-60" />

// //           <input
// //             value={input}
// //             onChange={(e) => setInput(e.target.value)}
// //             placeholder="Ask Task Mind..."
// //             className="flex-1 bg-white/5 px-4 py-2 rounded-full outline-none"
// //           />

// //           <button
// //             onClick={sendMessage}
// //             className="bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-full"
// //           >
// //             <Send size={18} />
// //           </button>
// //         </div>
// //       </div>

// //       <div className="bg-[#0F172A] border-l border-white/10 p-4">
// //         <h2 className="text-sm font-semibold mb-3">AI Insights</h2>

// //         <div className="space-y-3">
// //           <div className="bg-white/5 p-3 rounded-lg text-xs">Recent AI task generated</div>
// //           <div className="bg-white/5 p-3 rounded-lg text-xs">Email draft created</div>
// //           <div className="bg-white/5 p-3 rounded-lg text-xs">Report summary ready</div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// import { useState, useRef, useEffect } from "react";
// import { runTask } from "./services/api";
// import {
//   Send,
//   Paperclip,
//   Mic,
//   Bell,
//   Settings,
//   Moon,
//   Bot,
//   LayoutDashboard,
//   Sparkles,
//   ListTodo,
//   Grid,
// } from "lucide-react";

// export default function TaskMind() {
//   const [messages, setMessages] = useState([
//     {
//       role: "ai",
//       text: "Hello! I am Task Mind 🤖 How can I help you today?",
//       time: new Date().toLocaleTimeString(),
//     },
//   ]);
//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);

//   const messagesEndRef = useRef(null);

//   // Auto-scroll to latest message
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const sendMessage = async () => {
//     if (!input.trim()) return;

//     const userMsg = {
//       role: "user",
//       text: input,
//       time: new Date().toLocaleTimeString(),
//     };

//     setMessages((prev) => [...prev, userMsg]);
//     const currentInput = input;
//     setInput("");
//     setLoading(true);

//     try {
//       const res = await runTask("summary", currentInput);

//       const aiMsg = {
//         role: "ai",
//         text: res.result,
//         time: new Date().toLocaleTimeString(),
//       };

//       setMessages((prev) => [...prev, aiMsg]);
//     } catch (err) {
//       setMessages((prev) => [
//         ...prev,
//         {
//           role: "ai",
//           text: "Error: AI service not responding",
//           time: new Date().toLocaleTimeString(),
//         },
//       ]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Send message on Enter key
//   const handleKeyDown = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       sendMessage();
//     }
//   };

//   return (
//     <div className="h-screen w-full bg-gradient-to-br from-[#0B0F1A] to-[#111827] text-white grid grid-cols-[260px_1fr_300px] font-inter">
      
//       {/* Sidebar */}
//       <aside className="bg-[#0F172A] border-r border-white/10 p-6 flex flex-col justify-between">
//         <div>
//           <div className="flex items-center gap-2 mb-8">
//             <Sparkles className="text-purple-400" />
//             <h1 className="text-xl font-bold">Task Mind</h1>
//           </div>

//           <nav className="space-y-3 text-sm">
//             <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" />
//             <NavItem
//               icon={<Bot size={18} />}
//               label="AI Workspace"
//               active
//             />
//             <NavItem icon={<ListTodo size={18} />} label="Smart Tasks" />
//             <NavItem icon={<Grid size={18} />} label="Task Matrix" />
//             <NavItem icon={<Settings size={18} />} label="Settings" />
//           </nav>
//         </div>

//         <div className="text-center text-xs text-gray-400">
//           <Bot className="mx-auto mb-2" />
//           <p>Task Mind AI</p>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <main className="flex flex-col">
//         {/* Top Bar */}
//         <header className="flex items-center justify-between p-6 border-b border-white/10 backdrop-blur-md bg-white/5">
//           <h2 className="text-lg font-semibold">
//             Welcome Back <span className="ml-1">👋</span>
//           </h2>

//           <div className="flex items-center gap-4">
//             <input
//               placeholder="Search..."
//               className="bg-white/10 px-4 py-2 rounded-full text-sm outline-none focus:ring-2 focus:ring-purple-500"
//             />
//             <Bell className="cursor-pointer opacity-70 hover:opacity-100" />
//             <Settings className="cursor-pointer opacity-70 hover:opacity-100" />
//             <Moon className="cursor-pointer opacity-70 hover:opacity-100" />
//           </div>
//         </header>

//         {/* Chat Messages */}
//         <section className="flex-1 overflow-y-auto p-6 space-y-4">
//           {messages.map((msg, i) => (
//             <div
//               key={i}
//               className={`flex ${
//                 msg.role === "user" ? "justify-end" : "justify-start"
//               }`}
//             >
//               <div
//                 className={`max-w-[70%] p-4 rounded-2xl text-sm border backdrop-blur-md ${
//                   msg.role === "user"
//                     ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white border-transparent"
//                     : "bg-white/5 border-white/10"
//                 }`}
//               >
//                 <p className="whitespace-pre-wrap">{msg.text}</p>
//                 <span className="block text-[10px] opacity-60 mt-2 text-right">
//                   {msg.time}
//                 </span>
//               </div>
//             </div>
//           ))}

//           {/* Typing Indicator */}
//           {loading && (
//             <div className="flex items-center gap-2 text-xs text-gray-400">
//               <Bot size={16} />
//               Task Mind is thinking...
//             </div>
//           )}

//           <div ref={messagesEndRef} />

//           {/* Suggestion Chips */}
//           <div className="flex gap-2 flex-wrap pt-4">
//             {["Summarize data", "Generate report", "Write email"].map(
//               (text, i) => (
//                 <button
//                   key={i}
//                   onClick={() => setInput(text)}
//                   className="text-xs bg-white/10 px-3 py-1 rounded-full hover:bg-white/20 transition"
//                 >
//                   {text}
//                 </button>
//               )
//             )}
//           </div>
//         </section>

//         {/* Chat Input */}
//         <footer className="p-4 border-t border-white/10 flex items-center gap-3 bg-[#0F172A]">
//           <Paperclip className="opacity-60 cursor-pointer" />
//           <Mic className="opacity-60 cursor-pointer" />

//           <textarea
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             onKeyDown={handleKeyDown}
//             placeholder="Ask Task Mind..."
//             rows={1}
//             className="flex-1 bg-white/10 px-4 py-2 rounded-xl outline-none resize-none"
//           />

//           <button
//             onClick={sendMessage}
//             className="bg-gradient-to-r from-purple-500 to-blue-500 p-3 rounded-full hover:opacity-90 transition"
//           >
//             <Send size={18} />
//           </button>
//         </footer>
//       </main>

//       {/* Right Insights Panel */}
//       <aside className="bg-[#0F172A] border-l border-white/10 p-6">
//         <h2 className="text-sm font-semibold mb-4">AI Insights</h2>
//         <div className="space-y-3 text-xs">
//           <InsightCard text="Recent AI task generated" />
//           <InsightCard text="Email draft created" />
//           <InsightCard text="Report summary ready" />
//         </div>
//       </aside>
//     </div>
//   );
// }

// /* Reusable Components */
// const NavItem = ({ icon, label, active }) => (
//   <div
//     className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition ${
//       active
//         ? "bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-purple-300"
//         : "text-gray-400 hover:bg-white/5 hover:text-white"
//     }`}
//   >
//     {icon}
//     <span>{label}</span>
//   </div>
// );

// const InsightCard = ({ text }) => (
//   <div className="bg-white/5 p-3 rounded-lg border border-white/10">
//     {text}
//   </div>
// );

import { useState } from "react";
import { runTask } from "./services/api";
import "./App.css";

export default function App() {
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hello! I am Task Mind 🤖 How can I help you today?",
      time: new Date().toLocaleTimeString(),
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = {
      role: "user",
      text: input,
      time: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await runTask("summary", input);

      const aiMsg = {
        role: "ai",
        text: res.result,
        time: new Date().toLocaleTimeString(),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "Error: AI service not responding",
          time: new Date().toLocaleTimeString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div>
          <div className="logo">Task Mind</div>
          <div className="nav-item">Dashboard</div>
          <div className="nav-item active">AI Workspace</div>
          <div className="nav-item">Smart Tasks</div>
          <div className="nav-item">Task Matrix</div>
          <div className="nav-item">Settings</div>
        </div>
        <div style={{ textAlign: "center", opacity: 0.6 }}>
          🤖 Task Mind AI
        </div>
      </aside>

      {/* Main Content */}
      <main className="main">
        <div className="topbar">
          <h3>Welcome Back, John 👋</h3>
          <input className="search-input" placeholder="Search..." />
        </div>

        <div className="chat-container">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`message ${msg.role === "user" ? "user" : "ai"}`}
            >
              {msg.text}
              <div className="timestamp">{msg.time}</div>
            </div>
          ))}

          {loading && <div className="typing">Task Mind is thinking...</div>}
        </div>

        {/* Suggestion Buttons */}
        <div className="suggestions">
          {["Summarize data", "Generate report", "Write email"].map(
            (text, i) => (
              <button
                key={i}
                className="suggestion-btn"
                onClick={() => setInput(text)}
              >
                {text}
              </button>
            )
          )}
        </div>

        {/* Input Area */}
        <div className="input-area">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Task Mind..."
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button className="send-btn" onClick={sendMessage}>
            ➤
          </button>
        </div>
      </main>

      {/* Insights Panel */}
      <aside className="insights">
        <h3>AI Insights</h3>
        <div className="insight-card">Recent AI task generated</div>
        <div className="insight-card">Email draft created</div>
        <div className="insight-card">Report summary ready</div>
      </aside>
    </div>
  );
}