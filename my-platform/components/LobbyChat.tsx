import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

const LobbyChat = () => {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    const fetchMessages = async () => {
      const { data } = await supabase
        .from('lobby_messages')
        .select('*')
        .order('created_at', { ascending: true });
      setMessages(data);
    };
    fetchMessages();

    const subscription = supabase
      .from('lobby_messages')
      .on('INSERT', payload => setMessages(prev => [...prev, payload.new]))
      .subscribe();

    return () => {
      supabase.removeSubscription(subscription);
    };
  }, []);

  const sendMessage = async () => {
    if (!input) return;
    await supabase.from('lobby_messages').insert({ content: input });
    setInput('');
  };

  return (
    <div>
      <h2>Lobby Chat</h2>
      <div className="messages">
        {messages.map(msg => (
          <div key={msg.id}>{msg.content}</div>
        ))}
      </div>
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Type a message..."
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default LobbyChat;
