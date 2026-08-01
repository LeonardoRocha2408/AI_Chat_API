import Message from ".././Messages/Message";
import "./ChatHistory.css"
function ChatHistory({ messages }) {
    return (
            <div className="chat-history">
                {messages.map((m) => (
                    <Message
                        key={m.id}
                        message={m}
                        className={m.role} />
                ))}
            </div>
    );
}

export default ChatHistory;