import React, { useState, useEffect } from 'react';
import useWebSocket from 'react-use-websocket';

// 替换成你云服务器的实际公网 IP
const WS_URL = 'wss://101.43.94.188/ws';

const Chat = () => {
  const [username, setUsername] = useState('');
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');

  const { sendJsonMessage, lastJsonMessage, readyState } = useWebSocket(WS_URL, {
    onOpen: () => console.log('WebSocket connection opened.'),
    onClose: () => console.log('WebSocket connection closed.'),
  });

  // 处理接收到的消息
  useEffect(() => {
    if (lastJsonMessage !== null) {
      setMessages((prev) => [...prev, lastJsonMessage]);
    }
  }, [lastJsonMessage]);

  const handleSendMessage = () => {
    if (inputMessage.trim() !== '' && username.trim() !== '') {
      const message = {
        type: 'private_chat', // 假设你的后端处理这种类型的消息
        sender: username,
        recipient: 'some_recipient', // 你需要找到方法获取这个值
        content: inputMessage,
      };
      sendJsonMessage(message);
      setInputMessage('');
    }
  };

  const connectionStatus = {
    0: 'Connecting',
    1: 'Open',
    2: 'Closing',
    3: 'Closed',
  }[readyState];

  return (
    <div>
      <h2>WebSocket Chat</h2>
      <p>Connection Status: {connectionStatus}</p>
      <input
        type="text"
        placeholder="Enter your username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <div>
        {messages.map((msg, index) => (
          <div key={index}>
            <strong>{msg.sender}:</strong> {msg.content}
          </div>
        ))}
      </div>
      <div>
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
        />
        <button onClick={handleSendMessage}>Send</button>
      </div>
    </div>
  );
};

export default Chat;
