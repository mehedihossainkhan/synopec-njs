"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from "next/link";
import { useStore } from "@/context/StoreContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const {fetchSession} = useStore()

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // Redirect to dashboard or another protected page upon successful login
        router.replace("/store");
        window.location.reload();
      } else {
        setError(data.message || "An error occurred. Please try again.");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    }
  };

  return (
    <>
      <div className="login-page-wrap p-t-65">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-7">
              <div className="common-user-form-wrap">
                <h1>Account Login</h1>
                {error && <p style={{color: "red"}}>{error}</p>}
                <form id="user-signin" onSubmit={handleLogin}>
                  <label>Phone/Email*</label>
                  <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email"
                      required
                  />
                  <div className="label-wrap">
                    <label>Password*</label>
                    <Link href="/store/forgotpassword"><p> Forgot Password?</p></Link>
                  </div>
                  <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password"
                      required
                  />
                </form>

              </div>
              <button className="login-button" for="user-signin" type="submit" onClick={handleLogin}>Login</button>
              <div className='bar-container'>
                <div className='bars'></div>
                <p className='bar-message'>Don&apos;t have an account?</p>
                <div className='bars'></div>
              </div>
              <button className="register-button" for="user-register" 
                onClick={() => router.push("/store/register")}
              >Create Your Account</button>
            </div>
          </div>
        </div>
      </div>

    </>
  );
}