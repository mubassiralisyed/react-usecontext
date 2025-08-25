import React, { useContext, useState } from "react";
import UserContext from "../context/UserContext";

function Login() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState(null);
  const { setUser } = useContext(UserContext);
  const handleLogin = (e) => {
    e.preventDefault();
    setUser({ userName, password });
  };
  return (
    <div className="bg-pink-900 p-4 rounded-lg shadow-md">
      <h2>Login</h2>
      <input
        type="text"
        value={userName}
        placeholder="Username"
        onChange={(e) => setUserName(e.target.value)}
      />
      <input
        type="password"
        value={password}
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
export default Login;
