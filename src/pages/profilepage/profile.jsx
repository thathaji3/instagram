import React, { useState } from "react";
import image from "../../assets/my.jpg"
import {
  FaVideo,
  FaPaperPlane, 
  FaTh, // Posts tab icon
  FaUserTag, // Tagged tab icon
  FaUserPlus, // Add user icon
  FaHeart, // Post hover icon
} from "react-icons/fa";
import styles from "./profile.module.scss";
// --- Main Profile Component ---
function Profile() {
  const [activeTab, setActiveTab] = useState("posts");

  // Data updated to match the screenshot details
  const profileData = {
    username: "thathaji_kotari__",
    name: "Thathaji",
    postsCount: 14,
    followersCount: 451,
    followingCount: 456,
    bio: "WHEN YOUR INTENTION ARE PURE NOTHING CAN STOP YOU.",
    followedBy: "rohit sharma",
    // Placeholder image matching the style in the screenshot
    profilePic:image, 
  };

  // Placeholder story highlights
  // --- Highlights with Marvel images mapped by index ---
const highlights = ["H_1", "H_2", "H_3", "H_4", "H_5", "H_6"];

// Marvel image links for highlights
const highlightImages = [
  "https://i.pravatar.cc/150?img=20",        // H_1 -Iron Man
  "https://i.pravatar.cc/150?img=3",       // H_2 -Spider-Man
  "https://i.pravatar.cc/150?img=9",       // H_2 -Spider-Man
  "https://i.pravatar.cc/150?img=15",       // H_2 -Spider-Man
  "https://i.pravatar.cc/150?img=20",       // H_2 -Spider-Man
  "",         // H_3 - Captain America
 ];

  // Placeholder posts data (replicate the 3x3 grid)
const posts = [
  { id: 1, image: "https://images.unsplash.com/photo-1606112219348-204d7d8b94ee?q=80&w=500&auto=format&fit=crop" }, // Iron Man
  { id: 2, image: "https://i.pravatar.cc/150?img=2" }, // Spider-Man
  { id: 3, image: "https://i.pravatar.cc/150?img=5" }, // Captain America
  { id: 4, image: "https://i.pravatar.cc/150?img=3" }, // Thor
  { id: 5, image: "https://i.pravatar.cc/150?img=7" }, // Black Panther
  { id: 6, image: "https://i.pravatar.cc/150?img=8" }, // Doctor Strange
  { id: 7, image: "https://i.pravatar.cc/150?img=9" }, // Hulk
  { id: 8, image: "https://i.pravatar.cc/150?img=10" }, // Ant-Man
  { id: 9, image: "https://i.pravatar.cc/150?img=11" }, // Avengers team
];


  return (
    <div className={styles.appContainer}>
      {/* The main content area is now centered and occupies the full width */}
      <main className={styles.profileMain}>
        {/* ---------- Header Section (Desktop Layout) ---------- */}
        <header className={styles.header}>
          <div className={styles.profilePicContainer}>
            <img src={profileData.profilePic} alt="profile" className={styles.profilePicture} />
          </div>

          <div className={styles.userInfo}>
            <div className={styles.usernameRow}>
              <h1>{profileData.username}</h1>
              {/* Extra Feature: Following/Message buttons */}
              <button className={`${styles.actionButton} ${styles.followingBtn}`}>Following</button>
              <button className={`${styles.actionButton} ${styles.messageBtn}`}>Message</button>
              <FaUserPlus size={20} className={styles.addUserIcon} />
            </div>

            <ul className={styles.stats}>
              <li>
                <strong>{profileData.postsCount}</strong> posts
              </li>
              <li>
                <strong>{profileData.followersCount}</strong> followers
              </li>
              <li>
                <strong>{profileData.followingCount}</strong> following
              </li>
            </ul>

            <div className={styles.bio}>
              <p className={styles.name}>{profileData.name}</p>
              <p className={styles.bioText}>{profileData.bio}</p>
              {/* Extra Feature: Followed by line */}
              <p className={styles.followedBy}>
                <span className={styles.followedByDot}>•</span> Followed by <strong>{profileData.followedBy}</strong>
              </p>
            </div>
          </div>
        </header>

        {/* ---------- Highlights ---------- */}
       {/* ---------- Highlights ---------- */}
<div className={styles.highlights}>
  {highlights.map((label, index) => (
    <div key={index} className={styles.highlightItem}>
      <div className={styles.highlightCircle}>
        <img
          src={highlightImages[index]}
          alt={label}
          className={styles.highlightImage}
        />
      </div>
      <p className={styles.highlightLabel}>{label}</p>
    </div>
  ))}
</div>


        {/* ---------- Tabs ---------- */}
        <nav className={styles.tabs}>
          <div
            className={`${styles.tabItem} ${activeTab === "posts" ? styles.active : ""}`}
            onClick={() => setActiveTab("posts")}
          >
            <FaTh size={14} /> <span>POSTS</span>
          </div>
          {/* Extra Feature: Reels Tab */}
          <div
            className={`${styles.tabItem} ${activeTab === "reels" ? styles.active : ""}`}
            onClick={() => setActiveTab("reels")}
          >
            <FaVideo size={14} /> <span>REELS</span>
          </div>
          {/* Tagged Tab */}
          <div
            className={`${styles.tabItem} ${activeTab === "tagged" ? styles.active : ""}`}
            onClick={() => setActiveTab("tagged")}
          >
            <FaUserTag size={14} /> <span>TAGGED</span>
          </div>
        </nav>

        {/* ---------- Posts Grid (Conditional Rendering based on Tab) ---------- */}
        <div className={styles.postsGrid}>
          {activeTab === "posts" && posts.map((post) => (
            // Extra Feature: Post Hover Overlay (simulating likes/comments view)
            <div key={post.id} className={styles.post}>
              <img src={post.image} alt={`Post ${post.id}`} />
              <div className={styles.postOverlay}>
                  <p><FaHeart size={20}/> 1.2k</p>
                  <p><FaPaperPlane size={20}/> 54</p>
              </div>
            </div>
          ))}
          {activeTab !== "posts" && (
            <p className={styles.emptyTabMessage}>
              No {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} content available yet.
            </p>
          )}
        </div>
      </main>
      
      {/* Extra Feature: Floating Message Bubble */}
      <div className={styles.messagesBubble}>
        <FaPaperPlane size={20} /> Messages
      </div>
    </div>
  ); 
}
export default Profile;
