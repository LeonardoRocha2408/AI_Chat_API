import "./Login.css"
import { Link } from "react-router-dom";
import { useState } from "react";


function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [passwordError, setPasswordError] = useState("");

    async function SendDatalogin(e) {
        e.preventDefault();

        try {
            const response = await fetch("https://localhost:7076/user/account_login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    Username: username,
                    Password: password
                })
            })

            if (response.ok) {
                const data = await response.json();
                console.log(data);
                localStorage.setItem("token", data.token);
                window.location.href = "/chat"
            }
            else if (response.status >= 400 && response.status < 500) {
                setPasswordError("Incorrect data");
                return;
            }
            
        }
        catch (error) {
            alert(error);
        }
    }
  return (
      <>
        <div className="login-page">
            <form id="form" onSubmit={SendDatalogin}>
                <img id="formImg" src="../../.././Images/login.png"/>
                <div className="organizeInput">
                    <label htmlFor="inputUsername">
                        <img className="imgInput" src="../../.././Images/iconUser.png"/>
                    </label>
                    <input
                        type="text"
                        id="inputUsername"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value) }></input>
                </div>

                <div className="organizeInput">
                    <label htmlFor="inputPassword" >
                        <img className="imgInput" src="../../.././Images/iconPassword.png"/>
                    </label>
                    <input
                        type="password"
                        id="inputPassword"
                        placeholder="Password"
                        value={password}
                        onChange={(e) =>  setPassword(e.target.value)}></input>
                  </div>
                  {passwordError && (<span className="error">{passwordError}</span>)}
                <button id="button-login" type="submit">Enter</button>

                <span><Link to="/change_password">Forgot your password?</Link></span>
                <span><Link to="/register">Don't have an account yet? Sign up</Link></span>
            </form>
        </div>      
      </>
  );
}

export default Login;