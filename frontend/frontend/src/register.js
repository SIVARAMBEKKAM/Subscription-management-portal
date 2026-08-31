import React, { useRef } from "react";
import "./sign.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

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


    // ==========================================
    // NORMAL REGISTER
    // ==========================================

    const handleRegister = async (e) => {

        e.preventDefault();

        try {

            const email =
                emailref.current.value.trim();

            const password =
                passwordref.current.value;


            if (!email || !password) {

                alert(
                    "Please enter email and password"
                );

                return;

            }


            const res = await axios.post(

                "https://subscription-management-portal.onrender.com/api/auth/register",

                {
                    email,
                    password
                }

            );


            console.log(
                "REGISTER RESPONSE:",
                res.data
            );


            // ==================================
            // CHECK USER DATA
            // ==================================

            if (
                res.data.success &&
                res.data.user
            ) {

                localStorage.setItem(

                    "user",

                    JSON.stringify(
                        res.data.user
                    )

                );


                alert(
                    "Registration Successful"
                );


                navigate("/dashboard");

            }

            else {

                console.log(
                    "User data missing:",
                    res.data
                );


                alert(

                    res.data.message ||

                    "Registration successful, but user data was not returned."

                );

            }

        }

        catch (error) {

            console.log(
                "Register Error:",
                error
            );


            console.log(
                "Server Response:",
                error.response?.data
            );


            alert(

                error.response?.data?.message ||

                error.message ||

                "Registration failed"

            );

        }

    };


    // ==========================================
    // GOOGLE LOGIN / REGISTER
    // ==========================================

    const handleGoogleLogin = async () => {

        try {

            const result =
                await signInWithPopup(
                    auth,
                    provider
                );


            const firebaseUser =
                result.user;


            console.log(
                "Firebase User:",
                firebaseUser
            );


            const response =
                await axios.post(

                    "https://subscription-management-portal.onrender.com/api/auth/google",

                    {
                        email:
                            firebaseUser.email,

                        uid:
                            firebaseUser.uid
                    }

                );


            console.log(
                "GOOGLE RESPONSE:",
                response.data
            );


            if (
                response.data.success &&
                response.data.user
            ) {

                localStorage.setItem(

                    "user",

                    JSON.stringify(
                        response.data.user
                    )

                );


                navigate("/dashboard");

            }

            else {

                alert(

                    response.data.message ||

                    "Google login failed"

                );

            }

        }

        catch (error) {

            console.log(
                "Google Login Error:",
                error
            );


            console.log(
                "Server Response:",
                error.response?.data
            );


            alert(

                error.response?.data?.message ||

                error.message ||

                "Google login failed"

            );

        }

    };


    // ==========================================
    // UI
    // ==========================================

    return (

        <div className="signup-page">


            {/* ================= BRAND ================= */}

            <div className="brand">

                <div className="logo">

                    <img
                        src="icon.png"
                        alt="SubOptimize"
                    />

                </div>


                <h1>
                    SubOptimize
                </h1>

            </div>


            {/* ================= CARD ================= */}

            <div className="card">


                <h2>
                    Create your free account
                </h2>


                <p className="subtitle">

                    Start optimizing your enterprise
                    subscriptions today.

                </p>


                {/* ================= EMAIL ================= */}

                <div className="field">

                    <label>
                        Email Address
                    </label>


                    <div className="input-wrapper">

                        <input

                            type="email"

                            placeholder="jane@company.com"

                            ref={emailref}

                        />

                    </div>

                </div>


                {/* ================= PASSWORD ================= */}

                <div className="field">

                    <label>
                        Password
                    </label>


                    <div className="input-wrapper">

                        <input

                            type="password"

                            placeholder="••••••••"

                            ref={passwordref}

                        />

                    </div>

                </div>


                {/* ================= TERMS ================= */}

                <div className="terms">

                    <input
                        type="checkbox"
                    />


                    <span>

                        I agree to the{" "}

                        <a href="/">
                            Terms of Service
                        </a>{" "}

                        and{" "}

                        <a href="/">
                            Privacy Policy
                        </a>.

                    </span>

                </div>


                {/* ================= REGISTER ================= */}

                <button

                    className="signup-btn"

                    onClick={handleRegister}

                >

                    Sign Up

                    <span>
                        →
                    </span>

                </button>


                {/* ================= DIVIDER ================= */}

                <div className="divider">

                    <span>
                        OR CONTINUE WITH
                    </span>

                </div>


                {/* ================= GOOGLE ================= */}

                <button

                    className="google-btn"

                    onClick={handleGoogleLogin}

                >

                    <img

                        src="https://www.svgrepo.com/show/475656/google-color.svg"

                        alt="Google"

                    />


                    Continue with Google

                </button>

            </div>


            {/* ================= LOGIN ================= */}

            <p className="login">

                Already have an account?{" "}


                <a

                    href="/"

                    onClick={(e) => {

                        e.preventDefault();

                        navigate("/");

                    }}

                >

                    Log in

                </a>

            </p>


        </div>

    );

}


export default Register;