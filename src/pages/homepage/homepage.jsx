
import React, { useState } from 'react';
import styles from "./homepage.module.scss";
// Importing FaRegHeart for the unliked state, which is crucial for the visual toggle
import { FaHeart, FaRegHeart, FaRegComment, FaPaperPlane } from "react-icons/fa"; 
import image from "../../assets/my.jpg";

// --- 1. Share Options Component (Modal) ---
// This is the functional modal that appears when the share icon is clicked.
const ShareOptions = ({ onClose }) => (
  <div className={styles.shareOverlay} onClick={onClose}>
    <div className={styles.shareCard} onClick={(e) => e.stopPropagation()}>
      <h3>Share To...</h3>
      <ul>
        {/* Clicking any option simulates a share action and closes the modal */}
        <li onClick={onClose}>Share via **Direct Message** (Instagram)</li>
        <li onClick={onClose}>Share on **WhatsApp** 🟢</li>
        <li onClick={onClose}>Share on **Facebook** 🔵</li>
        <li onClick={onClose}>Share via **Email📧</li>
        <li onClick={onClose}>**Copy Link** 🔗</li>
      </ul>
      <button onClick={onClose}>Close</button>
    </div>
  </div>
);


function Homepage() {
  // ----------------------- Initial Data ---------------------------------------------
  const stories=[
    {id:1,username:"your story",avatar:image},
    {id:2,username:"mani_yalamsetti",avatar:"https://i.pravatar.cc/150?img=2"},
    {id:3,username:"jhansi_padala",avatar:"https://i.pravatar.cc/150?img=3"},
    {id:4,username:"venkataLakshmi_padala",avatar:"https://i.pravatar.cc/150?img=5"},
    {id:5,username:"raja_adi",avatar:"https://i.pravatar.cc/150?img=6"},
    {id:6,username:"mahendra_duggili",avatar:"https://i.pravatar.cc/150?img=7"},
    {id:7,username:"saisrinivas_rayavarapu",avatar:"https://i.pravatar.cc/150?img=8"},
    {id:8,username:"prasad_kinthada",avatar:"https://i.pravatar.cc/150?img=9"},
    {id:9,username:"chahal",avatar:"https://i.pravatar.cc/150?img=12"},
    {id:10,username:"shreyas_iyer",avatar:"https://i.pravatar.cc/150?img=10"},
    {id:11,username:"Rohit_sharma",avatar:"https://i.pravatar.cc/150?img=11"},
  ];

  const initialPosts = [
    // Ensure the Comment array has sample data for a more realistic look
    { id: 1, username: "Thathaji_kotari", userAvatar: image, postImage: image, likes: 120, Comment: ["Great shot!", "Looks awesome!"], share:1, caption: "Beautiful sunset 🌇", timeAgo: "2 hours ago", isLiked: false },
    { id: 2, username: "mani_yalamsetti", userAvatar: "https://i.pravatar.cc/150?img=2", postImage: "https://picsum.photos/600/400?random=2", likes: 130, Comment:[], share:4, caption: "Model vibes 😎", timeAgo: "3 hours ago", isLiked: false },
    { id: 3, username: "jhansi_padala", userAvatar: "https://i.pravatar.cc/150?img=3", postImage: "https://picsum.photos/600/400?random=3", likes: 98, Comment:[], share:3, caption: "Coffee time ☕", timeAgo: "4 hours ago", isLiked: false },
    { id: 4, username: "venkataLakshmi_padala", userAvatar: "https://i.pravatar.cc/150?img=5", postImage: "https://picsum.photos/600/400?random=4", likes: 150, Comment:[], share:4, caption: "Nature love 🌿", timeAgo: "5 hours ago", isLiked: false },
    { id: 5, username: "raja_adi", userAvatar: "https://i.pravatar.cc/150?img=6", postImage: "https://picsum.photos/600/400?random=5", likes: 175, Comment:[], share:0, caption: "Weekend chill 🎉", timeAgo: "6 hours ago", isLiked: false },
    { id: 6, username: "mahendra_duggili", userAvatar: "https://i.pravatar.cc/150?img=7", postImage: "https://picsum.photos/600/400?random=6", likes: 142, Comment:[], share:4, caption: "Exploring new places ✈️", timeAgo: "7 hours ago", isLiked: false },
    { id: 7, username: "saisrinivas_rayavarapu", userAvatar: "https://i.pravatar.cc/150?img=8", postImage: "https://picsum.photos/600/400?random=7", likes: 199, Comment:[], share:4, caption: "Life is a journey 🚶‍♂️", timeAgo: "8 hours ago", isLiked: false },
    { id: 8, username: "prasad_kinthada", userAvatar: "https://i.pravatar.cc/150?img=9", postImage: "https://picsum.photos/600/400?random=8", likes: 160, Comment:[], share:4, caption: "Good vibes only ✨", timeAgo: "9 hours ago", isLiked: false },
    { id: 9, username: "chahal", userAvatar: "https://i.pravatar.cc/150?img=12", postImage: "https://picsum.photos/600/400?random=9", likes: 222, Comment:[], share:4, caption: "Game on 🏏", timeAgo: "10 hours ago", isLiked: false },
    { id: 10, username: "shreyas_iyer", userAvatar: "https://i.pravatar.cc/150?img=10", postImage: "https://picsum.photos/600/400?random=10", likes: 205, Comment:[], share:4, caption: "Power mode 💪", timeAgo: "11 hours ago", isLiked: false },
    { id: 11, username: "Rohit_sharma", userAvatar: "https://i.pravatar.cc/150?img=11", postImage: "https://picsum.photos/600/400?random=11", likes: 320, Comment:[], share:1, caption: "Captain mode 🧢", timeAgo: "12 hours ago", isLiked: false },
  ];

  // ----------------------- State Management -----------------------
  const [posts, setPosts] = useState(initialPosts); 
  const [commentInput, setCommentInput] = useState("");
  const [activeCommentId, setActiveCommentId] = useState(null); 
  const [showShareOptions, setShowShareOptions] = useState(false); 

  // ----------------------- Handlers -----------------------

  const handleLike = (id) => {
    setPosts(
      posts.map((p) =>
        p.id === id 
          ? { 
              ...p, 
              isLiked: !p.isLiked, 
              likes: p.isLiked ? p.likes - 1 : p.likes + 1 
            } 
          : p
      )
    );
  };

  const handleCommentClick = (id) => {
    setActiveCommentId(activeCommentId === id ? null : id);
    setCommentInput("");
  };

  const handleCommentSubmit = (e, id) => {
    e.preventDefault();
    if (commentInput.trim() === "") return;

    setPosts(
      posts.map((p) =>
        p.id === id
          ? { ...p, Comment: [...p.Comment, commentInput.trim()] }
          : p
      )
    );

    setCommentInput("");
  };
  
  const handleShareClick = () => {
    setShowShareOptions(true);
  };

  // ----------------------- Render -----------------------

  return (
    <div className={styles.home}>
      {showShareOptions && <ShareOptions onClose={() => setShowShareOptions(false)} />}
      
      {/* ---------------------- Story Mapping ------------------------------ 	 	 	 */}
      <div className={styles.status}>
        {stories.map((story) => (
          <div key={story.id} className={styles.story}>
            <div className={styles.avatarWrapper}>
              <img 
                src={story.avatar}
                alt={story.username}
                className={styles.image}
              />
            </div>
            {/* Truncate long usernames using CSS */}
            <p className={styles.storyUsername}>{story.username}</p>
          </div>
        ))}
      </div>
      
      {/* -------------------------- Feed Mapping ---------------------------------------- */}
      <div className={styles.feed}>
        {posts.map((post) => (
          <div key={post.id} className={styles.post}>
            
            {/* Post Header */}
            <div className={styles.postHeader}>
              <div className={styles.postAvatarWrapper}>
                <img src={post.userAvatar} alt="post user avatar" />
              </div>
              <h1 className={styles.postUsername}>{post.username}</h1>
            </div>

            {/* Post Image */}
            <img src={post.postImage} alt="Post content" className={styles.postImage} />

            {/* Post Actions (Icons) */}
            <div className={styles.postActions}>
              {/* Like Icon */}
              {post.isLiked ? (
                <FaHeart 
                  className={styles.likedIcon} 
                  onClick={() => handleLike(post.id)} 
                />
              ) : (
                <FaRegHeart 
                  className={styles.icon} // General icon class
                  onClick={() => handleLike(post.id)} 
                />
              )}
              
              {/* Comment Icon */}
              <FaRegComment 
                className={styles.icon}
                onClick={() => handleCommentClick(post.id)} 
              />
              
              {/* Share Icon */}
              <FaPaperPlane 
                className={styles.icon}
                onClick={handleShareClick}
              />
            </div>

            {/* Post Stats & Caption */}
            <p className={styles.likesCount}>**{post.likes} likes**</p>
            <p className={styles.caption}>
              <span className={styles.captionUsername}>{post.username}</span> {post.caption}
            </p>

            {/* Display Comments Preview */}
            {post.Comment.length > 0 && (
                <div className={styles.commentsList}>
                    <p className={styles.viewComments}>
                        View all {post.Comment.length} comments
                    </p>
                    {/* Showing the latest comment */}
                    <p className={styles.lastComment}>
                        **User**: {post.Comment[post.Comment.length - 1]} 
                    </p>
                </div>
            )}
            
            <small className={styles.timeAgo}>{post.timeAgo}</small>
            
            {/* Conditional Comment Input Box */}
            {activeCommentId === post.id && (
              <form onSubmit={(e) => handleCommentSubmit(e, post.id)} className={styles.commentForm}>
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                />
                <button type="submit">Post</button>
              </form>
            )}

          </div>
        ))}
      </div>
    </div>
  );
}
export default Homepage


