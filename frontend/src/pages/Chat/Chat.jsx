import { useState } from 'react'
import ChatHistory from '../.././components/ChatHistory'
import "./Chat.css"

function Chat() {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);


    const handleChange = (e) => { setMessage(e.target.value) };

    async function sendMessage() {
        setMessages(prev => [
            ...prev,
            {
                id: crypto.randomUUID(),
                role: "user",
                content: message
            }
        ]);
        setMessage("");

        const token = localStorage.getItem("token");
        try {
            const response = await fetch("https://localhost:7076/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    content: message
                })
            }
            );
            if (!response.ok) {
                console.log(response)
                throw new Error(`HTTP ${response.status}`);
            }

            const data = await response.json();
            console.log(data)

            setMessages(prev => [
                ...prev,
                {
                    id: crypto.randomUUID(),
                    role: "assistant",
                    content: data.content
                }
            ]);
        }
        catch (error) {
            console.log(error);
            alert(error);
        }
    } 

    return (
        <>
            <div className="chat">
                <h1>My Chatbot</h1>

                <ChatHistory
                messages={messages} />

                <div className="organizes-input">
                    <label htmlFor="chat-input"></label>
                    <input 
                        id ="chat-input"
                        type="text"
                        placeholder="Ask something"
                        value={message}
                        onChange={handleChange}></input>

                    <button
                        className="button-sendMessage"
                        onClick={sendMessage}>↑</button>
                </div>
                
        </div>
       </>
  );
}


export default Chat;