import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import '../css/login.css';

export default function Login() {
  const resultNav = useNavigate();

  const [message, setMessage] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const getEmail = (e: FormData) => {
    setEmail(e.target.value);
  };
  const getPassword = (e: FormData) => {
    console.log("hello");
    setPassword(e.target.value);
  };

  const checkUser = () => {
    
    console.log("email...." + email);
    console.log("password...." + password);

    try {
      axios
        .get(
          "http://localhost:8080/online/exam/user/find?email=" +
            email +
            "&password=" +
            password
        )
        .then((res) => {
          console.log("res--->" + res.data);
          if (res.data == true) {
            localStorage.setItem("email", email);
            resultNav("/results");
          } else {
            setMessage("Credentials are not good");
          }
        });
    } catch (error) {
      setMessage("Credentials are not good");
    }
  };
  return (
    <div>
      <div className="container h-100">
        <div className="d-flex justify-content-center h-100">
          <div className="user_card">
            <div className="d-flex justify-content-center">
              <div className="brand_logo_container">
                <img
                  src="https://cdn.freebiesupply.com/logos/large/2x/pinterest-circle-logo-png-transparent.png"
                  className="brand_logo"
                  alt="Logo"
                />
              </div>
            </div>
            <div className="d-flex justify-content-center form_container">
              <form>
                <div className="input-group mb-3">
                  <div className="input-group-append">
                    <span className="input-group-text">
                      <i className="fas fa-user"></i>
                    </span>
                  </div>
                  <input
                    type="text"
                    name="email"
                    onChange={() => getEmail}
                    className="form-control input_user"
                    placeholder="email"
                  />
                </div>
                <div className="input-group mb-2">
                  <div className="input-group-append">
                    <span className="input-group-text">
                      <i className="fas fa-key"></i>
                    </span>
                  </div>
                  <input
                  name="password"
                    type="password"
                    onChange={() => getPassword}
                    className="form-control input_pass"
                    placeholder="password"
                  />
                </div>

                <div className="d-flex justify-content-center mt-3 login_container">
                  <button
                    type="button"
                    onClick={()=>{
                          resultNav("/results");
                       // checkUser
                    }}
                    className="btn login_btn"
                  >
                    Login
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
