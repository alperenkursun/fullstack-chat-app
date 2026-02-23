import { useState, useEffect, useRef } from 'react';
import { Container, Flex, Paper, Text, TextInput, ActionIcon, ScrollArea, Avatar, Group } from '@mantine/core';
import { io } from 'socket.io-client';

const socket = io("http://localhost:3001");

function App() {
  const [messages, setMessages] = useState([]);
  const [currentMessage, setCurrentMessage] = useState("");
  
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    socket.on("receive_message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off("receive_message");
    };
  }, []);

  const sendMessage = () => {
    if (currentMessage.trim() !== "") {
      const messageData = {
        id: Math.random().toString(36).substring(7),
        text: currentMessage,
        senderId: socket.id,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      socket.emit("send_message", messageData);
      setMessages((prev) => [...prev, messageData]);
      setCurrentMessage("");
    }
  };

  return (
    <Container size="sm" h="100vh" p="xs">
      <Paper shadow="xl" radius="md" h="100%" withBorder display="flex" style={{ flexDirection: 'column', overflow: 'hidden' }} bg="var(--mantine-color-dark-8)">
        
        <Paper p="md" bg="var(--mantine-color-dark-7)" radius={0} style={{ borderBottom: '1px solid var(--mantine-color-dark-4)' }}>
          <Group>
            <Avatar color="blue" radius="xl">G</Avatar>
            <div>
              <Text fw={600} size="md">Genel Sohbet Odası</Text>
              <Text size="xs" c="green.4">● Çevrimiçi</Text>
            </div>
          </Group>
        </Paper>

        <ScrollArea flex={1} p="md">
          <Flex direction="column" gap="md">
            {messages.map((msg) => {
              const isMe = msg.senderId === socket.id; 
              
              return (
                <Flex key={msg.id} justify={isMe ? 'flex-end' : 'flex-start'} align="flex-end" gap="xs">
                  {!isMe && <Avatar size="sm" radius="xl" color="gray">K</Avatar>}
                  
                  <Paper 
                    p="sm" 
                    radius="lg" 
                    bg={isMe ? 'blue.6' : 'dark.5'} 
                    c="white"
                    style={{ 
                      maxWidth: '75%', 
                      borderBottomRightRadius: isMe ? 4 : 'var(--mantine-radius-lg)', 
                      borderBottomLeftRadius: !isMe ? 4 : 'var(--mantine-radius-lg)' 
                    }}
                  >
                    <Text size="sm" style={{ wordBreak: 'break-word' }}>{msg.text}</Text>
                    <Text size="xs" c={isMe ? 'blue.1' : 'dark.2'} ta="right" mt={4}>{msg.time}</Text>
                  </Paper>
                </Flex>
              );
            })}
            <div ref={messagesEndRef} />
          </Flex>
        </ScrollArea>

        <Paper p="md" bg="var(--mantine-color-dark-7)" radius={0} style={{ borderTop: '1px solid var(--mantine-color-dark-4)' }}>
          <Group align="center" wrap="nowrap">
            <TextInput 
              placeholder="Mesajınızı yazın..." 
              flex={1} 
              radius="xl"
              size="md"
              variant="filled"
              value={currentMessage}
              onChange={(e) => setCurrentMessage(e.currentTarget.value)}
              onKeyDown={(e) => { e.key === 'Enter' && sendMessage(); }}
            />
            <ActionIcon 
              radius="xl" 
              size="xl" 
              color="blue" 
              variant="filled"
              onClick={sendMessage}
            >
              ➤
            </ActionIcon>
          </Group>
        </Paper>

      </Paper>
    </Container>
  );
}

export default App;