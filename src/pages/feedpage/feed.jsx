import React, { useState } from 'react';
import styles from './feed.module.scss'; // You'll need to create this CSS file

// --- Static Data ---

// Placeholder URLs for the mock videos
const VIDEO_URLS = [
    "https://assets.mixkit.co/videos/preview/mixkit-top-view-of-a-person-typing-on-a-laptop-4061-large.mp4",
    "https://assets.mixkit.co/videos/preview/mixkit-man-walking-on-a-mountain-in-the-fog-2735-large.mp4",
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4", // A long-term stable sample video
    "https://assets.mixkit.co/videos/preview/mixkit-making-coffee-on-a-wooden-counter-4170-large.mp4",
    "https://assets.mixkit.co/videos/preview/mixkit-athlete-walking-in-a-sports-stadium-1422-large.mp4",
    "https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-person-painting-a-picture-3814-large.mp4",
];

// Combine user data with video and post details
const REELS_DATA = [
    {
        id: 1,
        username: "Rohit_sharma",
        avatar: "https://i.pravatar.cc/150?img=11",
        videoUrl: VIDEO_URLS[4],

        likes: 3500,
        comments: 150,
        shares: 78
    },
    {
        id: 2,
        username: "mani_yalamsetti",
        avatar: "https://i.pravatar.cc/150?img=2",
        videoUrl: VIDEO_URLS[0],
    
        likes: 1234,
        comments: 56,
        shares: 12
    },
    {
        id: 3,
        username: "jhansi_padala",
        avatar: "https://i.pravatar.cc/150?img=3",
        videoUrl: VIDEO_URLS[3],
     
        likes: 2500,
        comments: 102,
        shares: 30
    },
    {
        id: 4,
        username: "saisrinivas_rayavarapu",
        avatar: "https://i.pravatar.cc/150?img=8",
        videoUrl: VIDEO_URLS[1],
       
        likes: 1800,
        comments: 70,
        shares: 20
    },
    {
        id: 5,
        username: "chahal",
        avatar: "https://i.pravatar.cc/150?img=12",
        videoUrl: VIDEO_URLS[2],
      
        likes: 950,
        comments: 40,
        shares: 10
    }
];

// --- ReelItem Component (for each individual reel) ---
const ReelItem = ({ reel }) => {
    return (
        <div className={styles.reelCard}>
            <div className={styles.videoContainer}>
                <video 
                    src={reel.videoUrl} 
                    className={styles.video} 
                    loop 
                    muted 
                    playsInline 
                    autoPlay 
                    controls
                >
                    Your browser does not support the video tag.
                </video>
            </div>
            <div className={styles.overlayContent}>
                <div className={styles.userInfo}>
                    <img src={reel.avatar} alt={reel.username} className={styles.avatar} />
                    <span className={styles.username}>@{reel.username}</span>
                </div>
                <p className={styles.caption}>{reel.caption}</p>
                <div className={styles.actions}>
                    <span>❤️ {reel.likes}</span>
                    <span>💬 {reel.comments}</span>
                    <span>✈️ {reel.shares}</span>
                </div>
            </div>
        </div>
    );
};

// --- ReelsPage Component ---
export const ReelsPage = () => {
    // For a real Reels page, you'd use IntersectionObserver to only autoPlay the visible video.
    // For this static, simple version, autoPlay/loop on the video element is sufficient.

    return (
        <div className={styles.reelsPageWrapper}>
            <div className={styles.reelsContainer}>
                {REELS_DATA.map((reel) => (
                    <ReelItem key={reel.id} reel={reel} />
                ))}
            </div>
        </div>
    );
}

export default ReelsPage;