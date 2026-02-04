import { useState } from 'react';
import './styles/App.css';
import './styles/message.css';
import ChatList from './components/ChatList.jsx';

function App() {
  const [chats, setChats] = useState([
    {
      id: 1,
      name: 'Pepe',
      status: 'en linea',
      messages: [
        { id: 1, text: 'hola', sender: 'user' },
        { id: 2, text: 'holaa, todo bien?', sender: 'bot' }
      ]
    },
    {
      id: 2,
      name: 'Jose',
      status: 'en linea',
      messages: [
        { id: 1, text: 'Buenas', sender: 'user' }
      ]
    }
  ]);

  const [activeChatId, setActiveChatId] = useState(1);

  const [newMessage, setNewMessage] = useState('');

  const activeChat = chats.find(chat => chat.id === activeChatId);

  const handleSendMessage = () => {
    if (newMessage.trim() === '') return;

    const updatedChats = chats.map(chat => {
      if (chat.id === activeChatId) {
        return {
          ...chat,
          messages: [
            ...chat.messages,
            {
              id: Date.now(),
              text: newMessage,
              sender: 'user'
            }
          ]
        };
      }
      return chat;
    });

    setChats(updatedChats);
    setNewMessage('');

    sendBotReply(activeChatId);
  };

       const sendBotReply = (chatId) => {
  setTimeout(() => {
    setChats(prevChats =>
      prevChats.map(chat => {
        if (chat.id === chatId) {
          return {
            ...chat,
            messages: [
              ...chat.messages,
              {
                id: Date.now(),
                text: 'Ok 👍',
                sender: 'bot'
              }
            ]
          };
        }
        return chat;
      })
    );
  }, 1200);
};

  return (
    <div className="app">
      <ChatList
        chats={chats}
        activeChatId={activeChatId}
        setActiveChatId={setActiveChatId}
        setChats={setChats}
      />

      <div className="chat-window">
        <h2>{activeChat.name}</h2>

        <div className="messages">
          {activeChat.messages.map(message => (
            <div
              key={message.id}
              className={`message ${message.sender}`}
            >
              {message.text}
            </div>
          ))}
        </div>

<div className="message-input">
  <input
    type="text"
    placeholder="Mensaje"
    value={newMessage}
    onChange={(e) => setNewMessage(e.target.value)}
  />
  <button onClick={handleSendMessage}>Enviar</button>

</div>

      </div>
    </div>
  );
}

export default App;