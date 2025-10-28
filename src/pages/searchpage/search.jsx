
// import React, { useState, useMemo } from 'react';
// // Assuming you have this CSS module
// import styles from "./search.module.scss";

// // --- Data Definitions ---

// // Placeholder image for 'your story' profile and 'Thathaji_kotari' post
// const PLACEHOLDER_AVATAR = "https://i.pravatar.cc/150?img=1";
// const PLACEHOLDER_POST_IMAGE = "https://picsum.photos/600/400?random=1";

// const ALL_USERS = [
//     { id: 1, username: "your_story", avatar: PLACEHOLDER_AVATAR },
//     { id: 2, username: "mani_yalamsetti", avatar: "https://i.pravatar.cc/150?img=2" },
//     { id: 3, username: "jhansi_padala", avatar: "https://i.pravatar.cc/150?img=3" },
//     { id: 4, username: "venkataLakshmi_padala", avatar: "https://i.pravatar.cc/150?img=5" },
//     { id: 5, username: "raja_adi", avatar: "https://i.pravatar.cc/150?img=6" },
//     { id: 6, username: "mahendra_duggili", avatar: "https://i.pravatar.cc/150?img=7" },
//     { id: 7, username: "saisrinivas_rayavarapu", avatar: "https://i.pravatar.cc/150?img=8" },
//     { id: 8, username: "prasad_kinthada", avatar: "https://i.pravatar.cc/150?img=9" },
//     { id: 9, username: "chahal", avatar: "https://i.pravatar.cc/150?img=12" },
//     { id: 10, username: "shreyas_iyer", avatar: "https://i.pravatar.cc/150?img=10" },
//     { id: 11, username: "Rohit_sharma", avatar: "https://i.pravatar.cc/150?img=11" },
// ];

// const ALL_POSTS = [
//     { id: 1, username: "your_story", userAvatar: PLACEHOLDER_AVATAR, postImage: PLACEHOLDER_POST_IMAGE, likes: 120, Comment: ["Great shot!", "Looks awesome!"], share: 1, caption: "Beautiful sunset 🌇", timeAgo: "2 hours ago", isLiked: false },
//     { id: 12, username: "your_story", userAvatar: PLACEHOLDER_AVATAR, postImage: "https://picsum.photos/600/400?random=12", likes: 50, Comment: [], share: 0, caption: "Another great day!", timeAgo: "1 hour ago", isLiked: true },
    
//     { id: 2, username: "mani_yalamsetti", userAvatar: "https://i.pravatar.cc/150?img=2", postImage: "https://picsum.photos/600/400?random=2", likes: 130, Comment: [], share: 4, caption: "Model vibes 😎", timeAgo: "3 hours ago", isLiked: false },
//     { id: 3, username: "jhansi_padala", userAvatar: "https://i.pravatar.cc/150?img=3", postImage: "https://picsum.photos/600/400?random=3", likes: 98, Comment: [], share: 3, caption: "Coffee time ☕", timeAgo: "4 hours ago", isLiked: false },
//     { id: 4, username: "venkataLakshmi_padala", userAvatar: "https://i.pravatar.cc/150?img=5", postImage: "https://picsum.photos/600/400?random=4", likes: 150, Comment: [], share: 4, caption: "Nature love 🌿", timeAgo: "5 hours ago", isLiked: false },
//     { id: 5, username: "raja_adi", userAvatar: "https://i.pravatar.cc/150?img=6", postImage: "https://picsum.photos/600/400?random=5", likes: 175, Comment: [], share: 0, caption: "Weekend chill 🎉", timeAgo: "6 hours ago", isLiked: false },
//     { id: 6, username: "mahendra_duggili", userAvatar: "https://i.pravatar.cc/150?img=7", postImage: "https://picsum.photos/600/400?random=6", likes: 142, Comment: [], share: 4, caption: "Exploring new places ✈️", timeAgo: "7 hours ago", isLiked: false },
//     { id: 7, username: "saisrinivas_rayavarapu", userAvatar: "https://i.pravatar.cc/150?img=8", postImage: "https://picsum.photos/600/400?random=7", likes: 199, Comment: [], share: 4, caption: "Life is a journey 🚶‍♂️", timeAgo: "8 hours ago", isLiked: false },
//     { id: 8, username: "prasad_kinthada", userAvatar: "https://i.pravatar.cc/150?img=9", postImage: "https://picsum.photos/600/400?random=8", likes: 160, Comment: [], share: 4, caption: "Good vibes only ✨", timeAgo: "9 hours ago", isLiked: false },
//     { id: 9, username: "chahal", userAvatar: "https://i.pravatar.cc/150?img=12", postImage: "https://picsum.photos/600/400?random=9", likes: 222, Comment: [], share: 4, caption: "Game on 🏏", timeAgo: "10 hours ago", isLiked: false },
//     { id: 10, username: "shreyas_iyer", userAvatar: "https://i.pravatar.cc/150?img=10", postImage: "https://picsum.photos/600/400?random=10", likes: 205, Comment: [], share: 4, caption: "Power mode 💪", timeAgo: "11 hours ago", isLiked: false },
//     { id: 11, username: "shreyas_iyer", userAvatar: "https://i.pravatar.cc/150?img=10", postImage: "https://picsum.photos/600/400?random=11", likes: 300, Comment: [], share: 5, caption: "Training hard!", timeAgo: "12 hours ago", isLiked: false },
// ];

// // --- Search Component ---

// export const Search = () => { // <-- FIX 1: Correctly define the functional component with 'export const'
//     // State for the search input value
//     const [search, setSearch] = useState("");
//     // State for the currently selected user profile to display posts
//     const [selectedUser, setSelectedUser] = useState(null);

//     // 1. Filter Users based on search input
//     const filteredUsers = useMemo(() => {
//         if (!search) return []; 
//         const lowerCaseSearch = search.toLowerCase();
//         return ALL_USERS.filter(user =>
//             user.username.toLowerCase().includes(lowerCaseSearch)
//         );
//     }, [search]);

//     // 2. Filter Posts based on the selected user
//     const selectedUserPosts = useMemo(() => {
//         if (!selectedUser) return [];
//         return ALL_POSTS.filter(post => post.username === selectedUser.username);
//     }, [selectedUser]);

//     // Handler for the input change
//     const handleSearchChange = (event) => {
//         setSearch(event.target.value);
//         // Clear the selected user when typing a new search
//         setSelectedUser(null); 
//     };

//     // Handler for clicking a user in the search results
//     const handleUserSelect = (user) => {
//         setSelectedUser(user);
//         // Clear the search input after selecting a user
//         setSearch(""); 
//     };

//     // --- Helper Components for Display ---

//     // Note: It's common practice to define helper components outside the main component 
//     // or use React.memo if they are defined inside, but for this simple example, 
//     // defining them inside is acceptable.
//     const UserSearchResult = ({ user, onClick }) => (
//         <div className={styles.userResult} onClick={() => onClick(user)}>
//             <img src={user.avatar} alt={user.username} className={styles.avatar} />
//             <div className={styles.username}>{user.username}</div>
//         </div>
//     );

//     const PostCard = ({ post }) => (
//         <div className={styles.postCard}>
//             <div className={styles.postHeader}>
//                 <img src={post.userAvatar} alt={post.username} className={styles.postAvatar} />
//                 <span className={styles.postUsername}>{post.username}</span>
//             </div>
//             {/* The image can sometimes fail to load, using an error handler can be helpful */}
//             <img src={post.postImage} alt={`Post by ${post.username}`} className={styles.postImage} />
//             <div className={styles.postFooter}>
//                 <p className={styles.caption}>
//                     <strong>{post.username}</strong> {post.caption}
//                 </p>
//                 <div className={styles.stats}>
//                     <span>❤️ {post.likes}</span>
//                     <span>💬 {post.Comment.length}</span>
//                     <span>🔗 {post.share}</span>
//                     <span className={styles.timeAgo}>{post.timeAgo}</span>
//                 </div>
//             </div>
//         </div>
//     );

//     // --- Render Logic ---

//     return (
//         <div className={styles.mainContainer}> 
            
//             {/* Left Panel: Search and User Results */}
//             <div className={styles.searchPanel}>
//                 <input
//                     type="text"
//                     placeholder="Search Profile"
//                     value={search}
//                     onChange={handleSearchChange}
//                     className={styles.searchInput}
//                 />

//                 <div className={styles.searchResultsList}>
//                     {search && filteredUsers.length === 0 && (
//                         <div className={styles.noResults}>No users found for **"{search}"**</div>
//                     )}
                    
//                     {filteredUsers.map(user => (
//                         <UserSearchResult 
//                             key={user.id} 
//                             user={user} 
//                             onClick={handleUserSelect} 
//                         />
//                     ))}
//                 </div>
//             </div>

//             {/* Right Panel: Selected User's Posts */}
//             <div className={styles.dataPanel}>
//                 {selectedUser ? (
//                     <>
//                         <h2 className={styles.panelTitle}>Posts for **@{selectedUser.username}**</h2>
//                         {selectedUserPosts.length > 0 ? (
//                             <div className={styles.postsGrid}>
//                                 {selectedUserPosts.map(post => (
//                                     // Use a unique combination for the key
//                                     <PostCard key={`post-${post.id}-${post.username}`} post={post} /> 
//                                 ))}
//                             </div>
//                         ) : (
//                             <div className={styles.noPostsMessage}>**@{selectedUser.username}** has no posts yet.</div>
//                         )}
//                     </>
//                 ) : (
//                     <div className={styles.initialMessage}>
//                         {search 
//                             ? "Keep typing to refine the search..."
//                             : "Type a username in the search bar (e.g., 'mani') and click a profile to view their posts here. 🔎"
//                         }
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };
// // FIX 2: Add default export (optional, depending on how you import, but common)
// export default Search;





import React, { useState, useMemo } from 'react';
// Assuming you have this CSS module
import styles from "./search.module.scss";

// --- Data Definitions (Mock Data) ---
// These are defined outside the component to prevent re-creation on every render, 
// treating them as static mock data fetched from an API in a real application.

// Placeholder image for 'your story' profile and 'Thathaji_kotari' post
const PLACEHOLDER_AVATAR = "https://i.pravatar.cc/150?img=1";
const PLACEHOLDER_POST_IMAGE = "https://picsum.photos/600/400?random=1";

// Array of user objects
const ALL_USERS = [
    { id: 1, username: "your_story", avatar: PLACEHOLDER_AVATAR },
    { id: 2, username: "mani_yalamsetti", avatar: "https://i.pravatar.cc/150?img=2" },
    { id: 3, username: "jhansi_padala", avatar: "https://i.pravatar.cc/150?img=3" },
    { id: 4, username: "venkataLakshmi_padala", avatar: "https://i.pravatar.cc/150?img=5" },
    { id: 5, username: "raja_adi", avatar: "https://i.pravatar.cc/150?img=6" },
    { id: 6, username: "mahendra_duggili", avatar: "https://i.pravatar.cc/150?img=7" },
    { id: 7, username: "saisrinivas_rayavarapu", avatar: "https://i.pravatar.cc/150?img=8" },
    { id: 8, username: "prasad_kinthada", avatar: "https://i.pravatar.cc/150?img=9" },
    { id: 9, username: "chahal", avatar: "https://i.pravatar.cc/150?img=12" },
    { id: 10, username: "shreyas_iyer", avatar: "https://i.pravatar.cc/150?img=10" },
    { id: 11, username: "Rohit_sharma", avatar: "https://i.pravatar.cc/150?img=11" },
];

// Array of post objects
const ALL_POSTS = [
    { id: 1, username: "your_story", userAvatar: PLACEHOLDER_AVATAR, postImage: PLACEHOLDER_POST_IMAGE, likes: 120, Comment: ["Great shot!", "Looks awesome!"], share: 1, caption: "Beautiful sunset 🌇", timeAgo: "2 hours ago", isLiked: false },
    { id: 12, username: "your_story", userAvatar: PLACEHOLDER_AVATAR, postImage: "https://picsum.photos/600/400?random=12", likes: 50, Comment: [], share: 0, caption: "Another great day!", timeAgo: "1 hour ago", isLiked: true },
    { id: 2, username: "mani_yalamsetti", userAvatar: "https://i.pravatar.cc/150?img=2", postImage: "https://picsum.photos/600/400?random=2", likes: 130, Comment: [], share: 4, caption: "Model vibes 😎", timeAgo: "3 hours ago", isLiked: false },
    { id: 3, username: "jhansi_padala", userAvatar: "https://i.pravatar.cc/150?img=3", postImage: "https://picsum.photos/600/400?random=3", likes: 98, Comment: [], share: 3, caption: "Coffee time ☕", timeAgo: "4 hours ago", isLiked: false },
    { id: 4, username: "venkataLakshmi_padala", userAvatar: "https://i.pravatar.cc/150?img=5", postImage: "https://picsum.photos/600/400?random=4", likes: 150, Comment: [], share: 4, caption: "Nature love 🌿", timeAgo: "5 hours ago", isLiked: false },
    { id: 5, username: "raja_adi", userAvatar: "https://i.pravatar.cc/150?img=6", postImage: "https://picsum.photos/600/400?random=5", likes: 175, Comment: [], share: 0, caption: "Weekend chill 🎉", timeAgo: "6 hours ago", isLiked: false },
    { id: 6, username: "mahendra_duggili", userAvatar: "https://i.pravatar.cc/150?img=7", postImage: "https://picsum.photos/600/400?random=6", likes: 142, Comment: [], share: 4, caption: "Exploring new places ✈️", timeAgo: "7 hours ago", isLiked: false },
    { id: 7, username: "saisrinivas_rayavarapu", userAvatar: "https://i.pravatar.cc/150?img=8", postImage: "https://picsum.photos/600/400?random=7", likes: 199, Comment: [], share: 4, caption: "Life is a journey 🚶‍♂️", timeAgo: "8 hours ago", isLiked: false },
    { id: 8, username: "prasad_kinthada", userAvatar: "https://i.pravatar.cc/150?img=9", postImage: "https://picsum.photos/600/400?random=8", likes: 160, Comment: [], share: 4, caption: "Good vibes only ✨", timeAgo: "9 hours ago", isLiked: false },
    { id: 9, username: "chahal", userAvatar: "https://i.pravatar.cc/150?img=12", postImage: "https://picsum.photos/600/400?random=9", likes: 222, Comment: [], share: 4, caption: "Game on 🏏", timeAgo: "10 hours ago", isLiked: false },
    { id: 10, username: "shreyas_iyer", userAvatar: "https://i.pravatar.cc/150?img=10", postImage: "https://picsum.photos/600/400?random=10", likes: 205, Comment: [], share: 4, caption: "Power mode 💪", timeAgo: "11 hours ago", isLiked: false },
    { id: 11, username: "shreyas_iyer", userAvatar: "https://i.pravatar.cc/150?img=10", postImage: "https://picsum.photos/600/400?random=11", likes: 300, Comment: [], share: 5, caption: "Training hard!", timeAgo: "12 hours ago", isLiked: false },
];

// --- Search Component Definition ---

/**
 * Main Search component that handles user searching and displaying a selected user's posts.
 * @returns {JSX.Element} The Search UI.
 */
export const Search = () => {
    // State Hook 1: Stores the text currently typed into the search input.
    // 'search' is the value, 'setSearch' is the function to update it.
    const [search, setSearch] = useState("");
    
    // State Hook 2: Stores the user object that has been selected from the search results.
    // This drives the content of the right-hand panel (Data Panel).
    const [selectedUser, setSelectedUser] = useState(null);

    // 1. Filter Users based on search input (Memoized Calculation)
    // useMemo is used here to prevent recalculating the 'filteredUsers' array 
    // on every component re-render. It only re-runs the filtering logic if the 'search' state changes.
    const filteredUsers = useMemo(() => {
        // If the search box is empty, don't show any results.
        if (!search) return []; 
        
        const lowerCaseSearch = search.toLowerCase();
        
        // Filter the master list of users based on whether their username includes the search string (case-insensitive).
        return ALL_USERS.filter(user =>
            user.username.toLowerCase().includes(lowerCaseSearch)
        );
    }, [search]); // Dependency array: Re-run this calculation only when 'search' changes.

    // 2. Filter Posts based on the selected user (Memoized Calculation)
    // This is run only when 'selectedUser' changes, efficiently retrieving the posts 
    // for the currently viewed profile.
    const selectedUserPosts = useMemo(() => {
        // If no user is selected, return an empty array of posts.
        if (!selectedUser) return [];
        
        // Filter the master list of posts to find all posts matching the selected user's username.
        return ALL_POSTS.filter(post => post.username === selectedUser.username);
    }, [selectedUser]); // Dependency array: Re-run this calculation only when 'selectedUser' changes.

    // --- Event Handlers ---

    // Handler for the input change event.
    const handleSearchChange = (event) => {
        // Update the 'search' state with the new input value.
        setSearch(event.target.value);
        
        // **Critical Logic:** Clear the selected user when the user starts typing a new search.
        // This switches the right panel from showing a user's posts back to the "initial message" state.
        setSelectedUser(null); 
    };

    // Handler for clicking a user in the search results list.
    const handleUserSelect = (user) => {
        // Set the selected user to display their posts.
        setSelectedUser(user);
        
        // **UX Improvement:** Clear the search input after selecting a user.
        // This hides the search results list, leaving a clean UI showing the user's posts.
        setSearch(""); 
    };

    // --- Helper Components for Display ---
    
    // UserSearchResult Component: Displays a single search result (avatar and username).
    // It takes the user object and an onClick handler as props.
    const UserSearchResult = ({ user, onClick }) => (
        <div className={styles.userResult} onClick={() => onClick(user)}>
            <img src={user.avatar} alt={user.username} className={styles.avatar} />
            <div className={styles.username}>{user.username}</div>
        </div>
    );

    // PostCard Component: Displays a single post (header, image, caption, stats).
    const PostCard = ({ post }) => (
        <div className={styles.postCard}>
            <div className={styles.postHeader}>
                <img src={post.userAvatar} alt={post.username} className={styles.postAvatar} />
                <span className={styles.postUsername}>{post.username}</span>
            </div>
            
            {/* The actual post image */}
            <img src={post.postImage} alt={`Post by ${post.username}`} className={styles.postImage} />
            
            <div className={styles.postFooter}>
                <p className={styles.caption}>
                    {/* Caption displays the username in bold for clarity */}
                    <strong>{post.username}</strong> {post.caption}
                </p>
                <div className={styles.stats}>
                    {/* Displaying likes, comments count, and share count */}
                    <span>❤️ {post.likes}</span>
                    <span>💬 {post.Comment.length}</span>
                    <span>🔗 {post.share}</span>
                    <span className={styles.timeAgo}>{post.timeAgo}</span>
                </div>
            </div>
        </div>
    );

    // --- Render Logic (JSX) ---

    return (
        <div className={styles.mainContainer}> 
            
            {/* Left Panel: Search and User Results Area */}
            <div className={styles.searchPanel}>
                <input
                    type="text"
                    placeholder="Search Profile"
                    value={search} // Controlled component: value is tied to the 'search' state
                    onChange={handleSearchChange} // Updates the 'search' state on every keystroke
                    className={styles.searchInput}
                />

                <div className={styles.searchResultsList}>
                    {/* Conditional rendering for "No results" message */}
                    {search && filteredUsers.length === 0 && (
                        <div className={styles.noResults}>No users found for **"{search}"**</div>
                    )}
                    
                    {/* Map the filtered users to render a clickable result component for each */}
                    {filteredUsers.map(user => (
                        <UserSearchResult 
                            key={user.id} // Essential for React list rendering performance
                            user={user} 
                            onClick={handleUserSelect} 
                        />
                    ))}
                </div>
            </div>

            {/* Right Panel: Selected User's Posts Display Area (Data Panel) */}
            <div className={styles.dataPanel}>
                {/* Conditional rendering: If a user is selected, show their posts. */}
                {selectedUser ? (
                    <>
                        <h2 className={styles.panelTitle}>Posts for **@{selectedUser.username}**</h2>
                        {selectedUserPosts.length > 0 ? (
                            // If posts exist, render them in a grid layout
                            <div className={styles.postsGrid}>
                                {selectedUserPosts.map(post => (
                                    // Key uses a combination to ensure uniqueness, though post.id should suffice
                                    <PostCard key={`post-${post.id}-${post.username}`} post={post} /> 
                                ))}
                            </div>
                        ) : (
                            // If no posts exist for the user
                            <div className={styles.noPostsMessage}>**@{selectedUser.username}** has no posts yet.</div>
                        )}
                    </>
                ) : (
                    // Conditional rendering: If no user is selected, show an instructional message.
                    <div className={styles.initialMessage}>
                        {/* Message changes based on whether the user has started typing or not */}
                        {search 
                            ? "Keep typing to refine the search..." // Showed when typing but no result is clicked
                            : "Type a username in the search bar (e.g., 'mani') and click a profile to view their posts here. 🔎" // Initial instruction
                        }
                    </div>
                )}
            </div>
        </div>
    );
};

// FIX 2: Add default export for easy import in other files.
export default Search;