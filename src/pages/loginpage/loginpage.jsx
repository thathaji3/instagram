import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaFacebook } from 'react-icons/fa';
import img from "../../assets/instagram.png"
import styles from "./loginpage.module.scss"
function LoginPage() {
  const [username, setUser] = useState("");
  const [password, setPassword] = useState("");
  const navigate=useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const staticUser="Thathaji"
    const staticId="123456"
    // alert(`Username: ${username}, Password: ${password}`);
    if(username===staticUser&&password===staticId){
      alert("login sucesfully")
      navigate("/home")
    }
    else{
    alert("invalid details")
    }
     };
  return (
    <div className={styles.login}>
      {/* leftSide image */}
      <div className={styles.imageBox}>
        <img src={img} alt="thathaji" className={styles.img}/>
      </div>
      {/* right side login */}
        <div className={styles.loginBox}>
          
        <h1 className={styles.instagram}>Instagram</h1>
        <form onSubmit={handleLogin} className={styles.form}>
          <input
            type="text"
            placeholder="Phone number, username, or email"
            value={username}
            onChange={(e) => setUser(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>

        <div className={styles.divider}>
          <hr />
          <span>OR</span>
          <hr />
        </div>

        <a
          href="https://www.facebook.com/login"
          target="_blank"
          rel="noopener noreferrer"
          className="facebook-login"
        >
          <FaFacebook size="25px" /> Login with Facebook
        </a>
       </div>
    </div>
  );
}
export default LoginPage;
