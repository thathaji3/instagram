
// import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
// import Sidenav from "./components/sidenav/Sidenav";
// import Homepage from "./pages/homepage/homepage";
// import Search from "./pages/searchpage/search";
// import Explore from "./pages/explorepage/explore";
// import Message from "./pages/messeges/message";
// import Feed from "./pages/feedpage/feed";
// import Notification from "./pages/notifications/notification";
// import LoginPage from "./pages/loginpage/loginpage";
// import Profile from "./pages/profilepage/profile";

// function App() {
//   const location= useLocation();
//   const showSideNav=location.pathname!=="/";
//   return (
//     <div className="App" style={{display:"flex"}}>
//       <BrowserRouter>
//       <div>
//     {showSideNav && <Sidenav/>}  
//       </div>
//       <div>
//        <Routes>
//           <Route path="/" element={<LoginPage />} />
//           <Route path="/home" element={<Homepage />} />
//           <Route path="/search" element={<Search />} />
//           <Route path="/explore" element={<Explore />} />
//           <Route path="/reels" element={<Feed />} />
//           <Route path="/messages" element={<Message />} />
//           <Route path="/profile" element={<Profile/>} >
//             <Route path="home" element={<Homepage/>}/>
//           </Route>
//         </Routes>
//       </div>
//       </BrowserRouter>
//     </div>
//   );
// }
// export default App;



import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Sidenav from "./components/sidenav/Sidenav";
import Homepage from "./pages/homepage/homepage";
import Search from "./pages/searchpage/search";
import Message from "./pages/messeges/message";
import Feed from "./pages/feedpage/feed";
import Notification from "./pages/notifications/notification";
import LoginPage from "./pages/loginpage/loginpage";
import Profile from "./pages/profilepage/profile";

function AppContent() {
  const location = useLocation();
  const showSideNav = location.pathname !== "/";

  return (
    <div className="App" style={{ display: "flex" }}>
      {showSideNav && <Sidenav />}

      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/home" element={<Homepage />} />
          <Route path="/search" element={<Search />} />
          {/* <Route path="/explore" element={<Explore />} /> */}
          <Route path="/reels" element={<Feed />} />
          <Route path="/messages" element={<Message />} />
          <Route path="/notifications" element={<Notification />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
