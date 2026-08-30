import React from 'react'
import './sign.css'
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useRef } from "react";
import {
  signInWithPopup
} from "firebase/auth";

import {
  auth,
  provider
} from "./firebase";



function Register() {

  const navigate = useNavigate();
  const emailref = useRef();
  const passwordref = useRef();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "https://subscription-management-portal.onrender.com/api/auth/register",
        {
          email: emailref.current.value,
          password: passwordref.current.value
        }
      );

      if (res.data && res.data.user && res.data.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));

        alert("Registration Successful");
        navigate("/dashboard");
      } else {
        console.warn("Register succeeded but response is missing user/token:", res.data);
        alert("Registration succeeded but something went wrong loading your account. Please try logging in.");
        navigate("/");
      }

    } catch (error) {
      console.log(error);
      console.log(error.response?.data);

      alert(
        error.response?.data?.message ||
        error.message
      );
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const firebaseUser = result.user;

      const response = await axios.post(
        "https://subscription-management-portal.onrender.com/api/auth/google",
        {
          email: firebaseUser.email,
          uid: firebaseUser.uid
        }
      );

      if (response.data && response.data.user) {
        localStorage.setItem("user", JSON.stringify(response.data.user));
        if (response.data.token) {
          localStorage.setItem("token", response.data.token);
        }
        navigate("/dashboard");
      } else {
        alert("Google login succeeded but something went wrong loading your account.");
      }

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="signup-page">
      <div className="brand">
        <div className="logo"><img src='icon.png'></img></div>
        <h1>SubOptimize</h1>
      </div>

      <div className="card">
        <h2>Create your free account</h2>
        <p className="subtitle">
          Start optimizing your enterprise subscriptions today.
        </p>

        <div className="field">
          <label>Email Address</label>
          <div className="input-wrapper">
            <input placeholder="jane@company.com" ref={emailref} />
          </div>
        </div>

        <div className="field">
          <label>Password</label>
          <div className="input-wrapper">
            <input type="password" placeholder="••••••••" ref={passwordref} />
          </div>
        </div>

        <div className="terms">
          <input type="checkbox" />
          <span>
            I agree to the <a>Terms of Service</a> and{" "}
            <a>Privacy Policy</a>.
          </span>
        </div>

        <button className="signup-btn" onClick={handleRegister}>
          Sign Up
          <span>→</span>
        </button>

        <div className="divider">
          <span>OR CONTINUE WITH</span>
        </div>

        <button className="google-btn" onClick={handleGoogleLogin}>
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt=""
          />
          Continue with Google
        </button>
      </div>

      <p className="login">
        Already have an account? <a onClick={() => navigate("/")}>Log in</a>
      </p>
    </div>
  );
}

export default Register;
import React from 'react'
import './sign.css'
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useRef } from "react";
import {
  signInWithPopup
} from "firebase/auth";

import {
  auth,
  provider
} from "./firebase";



function Register() {

  const navigate = useNavigate();
  const emailref = useRef();
  const passwordref = useRef();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
       "https://subscription-management-portal.onrender.com/api/auth/register",
        {
          email: emailref.current.value,
          password: passwordref.current.value
        }
      );

      if (res.data && res.data.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));

        alert("Registration Successful. Please log in.");
        navigate("/"); // no token issued on register, so go to Login page
      } else {
        console.warn("Register succeeded but response is missing user:", res.data);
        alert("Registration succeeded but something went wrong. Please try logging in.");
        navigate("/");
      }

    } catch (error) {
      console.log(error);
      console.log(error.response?.data);

      alert(
        error.response?.data?.message ||
        error.message
      );
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const firebaseUser = result.user;

      const response = await axios.post(
       "https://subscription-management-portal.onrender.com/api/auth/google",
        {
          email: firebaseUser.email,
          uid: firebaseUser.uid
        }
      );

      if (response.data && response.data.user) {
        localStorage.setItem("user", JSON.stringify(response.data.user));
        if (response.data.token) {
          localStorage.setItem("token", response.data.token);
        }
        navigate("/dashboard");
      } else {
        alert("Google login succeeded but something went wrong loading your account.");
      }

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="signup-page">
      <div className="brand">
        <div className="logo"><img src='icon.png'></img></div>
        <h1>SubOptimize</h1>
      </div>

      <div className="card">
        <h2>Create your free account</h2>
        <p className="subtitle">
          Start optimizing your enterprise subscriptions today.
        </p>

        <div className="field">
          <label>Email Address</label>
          <div className="input-wrapper">
            <input placeholder="jane@company.com" ref={emailref} />
          </div>
        </div>

        <div className="field">
          <label>Password</label>
          <div className="input-wrapper">
            <input type="password" placeholder="••••••••" ref={passwordref} />
          </div>
        </div>

        <div className="terms">
          <input type="checkbox" />
          <span>
            I agree to the <a>Terms of Service</a> and{" "}
            <a>Privacy Policy</a>.
          </span>
        </div>

        <button className="signup-btn" onClick={handleRegister}>
          Sign Up
          <span>→</span>
        </button>

        <div className="divider">
          <span>OR CONTINUE WITH</span>
        </div>

        <button className="google-btn" onClick={handleGoogleLogin}>
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt=""
          />
          Continue with Google
        </button>
      </div>

      <p className="login">
        Already have an account? <a onClick={() => navigate("/")}>Log in</a>
      </p>
    </div>
  );
}

export default Register;