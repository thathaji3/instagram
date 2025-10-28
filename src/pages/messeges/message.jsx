
import React, { useState } from 'react';
import styles from './messege.module.scss';
import image from "../../assets/my.jpg"
import { 
  FaChevronDown, FaSearch, FaRegHeart, FaPlus, FaHome, 
  FaRegPaperPlane, FaCompass, FaVideo, FaBars, FaRegSmile, FaCamera 
} from 'react-icons/fa'; 

// --- DUMMY DATA ---
const storyData = [
  { id: 1, username: 'Your note', avatar: 'https://i.pravatar.cc/150?img=1', isNote: true, statusText: 'Note' },
  { id: 2, username: 'jathi_ratna', avatar: 'https://i.pravatar.cc/150?img=2', statusText: 'A.R. Rahman, L...' },
  { id: 3, username: 'Yamuna...', avatar: 'https://i.pravatar.cc/150?img=3', statusText: 'K. S. Chithra' },
  { id: 4, username: 'Narimuni...', avatar: 'https://i.pravatar.cc/150?img=5', statusText: 'S.P.B., P.Sus...' },
  { id: 5, username: 'Oonapo', avatar: 'https://i.pravatar.cc/150?img=6', statusText: 'Hemachari' },
];

const initialChatData = [
  { id: 101, username: 'Thatthaji', message: 'You: Out - 3h', avatar: 'https://i.pravatar.cc/150?img=10', liked: false },
  { id: 102, username: 'venkatalami_padala', message: 'Liked a message - 14h', avatar: 'https://i.pravatar.cc/150?img=11', liked: true },
  { id: 103, username: 'mahalakshmi', message: 'You: Out - 13h', avatar: 'https://i.pravatar.cc/150?img=12' },
  { id: 104, username: 'my life_🦋', message: '@bkhl_ sent an attachment - 1d', avatar: 'https://i.pravatar.cc/150?img=13', isNew: true },
  { id: 105, username: 'venkatalaxmi🦋', message: 'Darahassini sent an attachment - 2d', avatar: 'https://i.pravatar.cc/150?img=14' },
  { id: 106, username: 'Satish Thaipudi', message: 'Satish sent an attachment - 2d', avatar: 'https://i.pravatar.cc/150?img=15' },
  { id: 107, username: 'Rishikesh', message: 'MEDARAMETLA sent an attachment - 2d', avatar: 'https://i.pravatar.cc/150?img=16' },
  { id: 108, username: 'Praveena ❣️', message: 'TQ 😄 akka - 3d', avatar: 'https://i.pravatar.cc/150?img=17' },
  { id: 109, username: 'venkat_nani', message: 'Fogrlos? sent an attachment - 4d', avatar: 'https://i.pravatar.cc/150?img=18' },
  { id: 110, username: 'sathish_ande', message: 'Thank you mithali! ❤️ - 4d', avatar: 'https://i.pravatar.cc/150?img=19' },
];

// --- Components ---
const StoryItem = ({ username, avatar, statusText, isNote }) => (
  <div className={styles.storyItem}>
    <div className={isNote ? styles.noteAvatar : styles.storyAvatar}>
      <img src={avatar} alt={username} />
      {isNote && <FaPlus className={styles.notePlus} />}
    </div>
    <div className={styles.storyUsername}>
      <span className={isNote ? styles.storyNoteName : styles.storyName}>
        {username.split('_')[0]}
      </span>
      <span className={isNote ? styles.storyNoteStatus : styles.storyCaption}>
        {isNote ? 'geshu' : statusText}
      </span>
    </div>
  </div>
);

const ChatItem = ({ id, username, message, avatar, liked, isNew, isSelected, onClick }) => (
  <div 
    className={`${styles.chatItem} ${isSelected ? styles.chatItemSelected : ''}`}
    onClick={() => onClick(id)}
  >
    <div className={styles.chatAvatar}>
      <img src={avatar} alt={username} />
    </div>
    <div className={styles.chatInfo}>
      <span className={styles.chatUsername}>{username}</span>
      <span className={isNew ? styles.chatNewMessage : styles.chatMessage}>{message}</span>
    </div>
    {liked && <FaRegHeart className={styles.likedIcon} />}
  </div>
);

const EmptyState = () => (
  <div className={styles.emptyState}>
    <div className={styles.messageIconContainer}>
      <FaRegPaperPlane className={styles.messageIcon} />
    </div>
    <h2 className={styles.emptyHeader}>Your messages</h2>
    <p className={styles.emptyText}>Send a message to start a chat.</p>
    <button className={styles.sendButton}>Send Message</button>
  </div>
);

const ChatView = ({ selectedChat, messages, onSendMessage }) => {
  const [inputValue, setInputValue] = useState("");

  const handleSend = () => {
    if (inputValue.trim() === "") return;
    const newMessage = {
      id: Date.now(),
      text: inputValue,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      isSender: true,
    };
    onSendMessage(newMessage);
    setInputValue("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className={styles.chatView}>
      {/* Header */}
      <div className={styles.chatHeader}>
        <div className={styles.chatProfile}>
          <img src={selectedChat.avatar} alt={selectedChat.username} className={styles.chatHeaderAvatar} />
          <span className={styles.chatHeaderUsername}>{selectedChat.username}</span>
        </div>
        <div className={styles.chatActions}>
          <FaVideo className={styles.chatActionIcon} />
          <FaBars className={styles.chatActionIcon} />
        </div>
      </div>

      {/* Message Area */}
      <div className={styles.messageArea}>
        {messages.map(msg => (
          <div key={msg.id} className={`${styles.messageBubble} ${msg.isSender ? styles.messageBubbleSender : styles.messageBubbleReceiver}`}>
            <p>{msg.text}</p>
            <span className={styles.messageTime}>{msg.time}</span>
          </div>
        ))}
      </div>

      {/* Input Bar */}
      <div className={styles.chatInputBar}>
        <button className={styles.cameraButton}><FaCamera /></button>
        <input 
          type="text" 
          placeholder={`Message ${selectedChat.username}...`} 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <FaRegSmile className={styles.chatInputIcon} />
        <button className={styles.sendTextButton} onClick={handleSend}>Send</button>
      </div>
    </div>
  );
};

// --- Main Component ---
function Message() {
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [chatData] = useState(initialChatData);
  const [chatMessages, setChatMessages] = useState({
    101: [
      { id: 1, text: "Hey, are you free this weekend?", time: "3:00 PM", isSender: false },
      { id: 2, text: "Out", time: "3:01 PM", isSender: true },
      { id: 3, text: "Cool! I'll text you later then.", time: "3:05 PM", isSender: false },
    ],   102: [
      { id: 1, text: "why me?", time: "3:00 PM", isSender: false },
      { id: 2, text: "Out", time: "3:01 PM", isSender: true },
      { id: 3, text: "Cool! I'll text you later then.", time: "3:05 PM", isSender: false },
    ],
  });

  const handleChatClick = (id) => {
    setSelectedChatId(id);
  };

  const handleSendMessage = (message) => {
    setChatMessages((prev) => ({
      ...prev,
      [selectedChatId]: [...(prev[selectedChatId] || []), message],
    }));
  };

  const filteredChats = chatData.filter(chat =>
    chat.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedChat = chatData.find(chat => chat.id === selectedChatId);
  const selectedMessages = chatMessages[selectedChatId] || [];

  return (
    <div className={styles.appContainer}>
      {/* Sidebar */}
      <div className={styles.sidebar}>
        <div className={styles.sidebarTop}>
          <img src={image} alt="Profile" className={styles.sidebarAvatar} />
        </div>
        <div className={styles.sidebarMenu}>
          <FaHome className={styles.sidebarIcon} />
          <FaRegPaperPlane className={`${styles.sidebarIcon} ${styles.activeIcon}`} />
          <FaCompass className={styles.sidebarIcon} />
          <FaVideo className={styles.sidebarIcon} />
          <FaRegHeart className={styles.sidebarIcon} />
        </div>
      </div>

      {/* Left Panel */}
      <div className={styles.leftPanel}>
        <div className={styles.header}>
          <span className={styles.profileName}>Tahthaji_kotari<FaChevronDown className={styles.downIcon} /></span>
          <FaPlus className={styles.plusIcon} />
        </div>

        {/* Search */}
        <div className={styles.search}>
          <FaSearch className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Stories */}
        <div className={styles.status}>
          {storyData.map(story => (
            <StoryItem key={story.id} {...story} />
          ))}
        </div>

        {/* Messages */}
        <div className={styles.content}>
          <h1 className={styles.messagesHeader}>Messages</h1>
          <span className={styles.requestsLink}>Requests</span>
        </div>

        {/* Chat List */}
        <div className={styles.chats}>
          {filteredChats.length > 0 ? (
            filteredChats.map(chat => (
              <ChatItem 
                key={chat.id} 
                {...chat} 
                isSelected={chat.id === selectedChatId}
                onClick={handleChatClick}
              />
            ))
          ) : (
            <p style={{ padding: '1rem', color: '#8e8e8e' }}>No chats found</p>
          )}
        </div>
      </div>

      {/* Right Panel */}
      <div className={styles.rightPanel}>
        {selectedChat ? (
          <ChatView 
            selectedChat={selectedChat} 
            messages={selectedMessages} 
            onSendMessage={handleSendMessage} 
          />
        ) : (
          <EmptyState />
        )}
      </div>
    </div>
  );
}

export default Message;