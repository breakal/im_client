import React, { useState, useEffect } from 'react';
import useWebSocket from 'react-use-websocket';

// ⚠️ 重要：将这里的 IP 地址替换成你云服务器的公网 IP
const WS_URL = 'ws://101.43.94.188/ws';

const App = () => {
  const [username, setUsername] = useState('');
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');

  const { sendJsonMessage, lastJsonMessage, readyState } = useWebSocket(WS_URL, {
    onOpen: () => console.log('WebSocket connection opened.'),
    onClose: () => console.log('WebSocket connection closed.'),
    shouldReconnect: (closeEvent) => true, // 保持连接的自动重连
  });

  // 处理收到的消息
  useEffect(() => {
    if (lastJsonMessage !== null) {
      setMessages((prev) => [...prev, lastJsonMessage]);
    }
  }, [lastJsonMessage]);

  const handleSendMessage = () => {
    if (inputMessage.trim() !== '' && username.trim() !== '') {
      const message = {
        type: 'private_chat', // 示例，根据你的后端协议修改
        sender: username,
        recipient: 'some_recipient', // 你需要实现选择接收者的功能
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

export default App;
