import '../styles/ChatList.css';



function ChatList({ chats, setActiveChatId, activeChatId, setChats }) {
    
  const handleNewChat = () => {
    const name = prompt('Nombre del chat nuevo:');
    if (!name) return;

    const newChat = {
      id: Date.now (),
      name: name,
      status: 'en linea',
      messages: []
    };
    
    setChats(prevChats => [...prevChats, newChat]);
  setActiveChatId(newChat.id);
};

  return (
     <div className="chat-list">
      <h2 className="chat-list-h2">Chats</h2>

      <button className="new-chat-btn" onClick={handleNewChat}>Agregar chat</button>

      <ul>
        {chats.map(chat => (
          <li 
          key={chat.id}
          onClick={ () => setActiveChatId(chat.id)}
            className={ `chat-item ${chat.id === activeChatId ? 'active' : ''}`}
                >
              <div className="avatar">
                {chat.name.charAt(0)}
              </div>

              <div className="chat-info">
                <span className="chat-name">{chat.name}</span>
                <span className="chat-status">{chat.status}</span>
              </div>
          </li>
        ))}
      </ul>
     </div>
  );
}
export default ChatList;
