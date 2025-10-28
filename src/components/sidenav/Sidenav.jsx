import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./Sidenav.module.scss";
import { 
  FaHome,       // Home
  FaSearch,     // Search
  FaCompass,    // Explore
  FaVideo,      // Reels
  FaPaperPlane, // Messages
  FaHeart,      // Notifications
  FaUser,       // Profile
  FaPlusCircle,  // Add Post
  FaSign
} from "react-icons/fa";

function SideNav() {
  return (
    
      <nav className={styles.main}>
        <div className={styles.sub1}>
          <span>Instagram</span>
          {/* <NavLink to="/" className={styles.nav}><FaSign/>Login</NavLink> */}
          <NavLink to="/home"className={styles.nav}><FaHome size={20} color="black"/>Home</NavLink>
          <NavLink to="/search"className={styles.nav}><FaSearch size={20} color="black"/>Search</NavLink>
          {/* <NavLink to="/explore"className={styles.nav}><FaCompass size={20} color="black"/>Explore</NavLink> */}
          <NavLink to="/reels"className={styles.nav}><FaVideo size={20} color="black"/>Reels</NavLink>
          <NavLink to="/messages"className={styles.nav}><FaPaperPlane size={20} color="black"/>Messages</NavLink>
        </div>
        <div className={styles.sub2}>
          <NavLink to="/profile" className={styles.nav}><FaUser size={20} color="black" border="50%"/>Profile</NavLink>
        </div>
      </nav>
    
  );
}
export default SideNav;








