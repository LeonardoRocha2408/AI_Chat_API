import "./Message.css"
function Message({ message, className }) {
    return (
        <>
            <div className={className}>
                <p>{message.content}</p>
            </div>
        </>
    );
}

export default Message;