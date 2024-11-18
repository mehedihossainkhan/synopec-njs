"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const [success, setSuccess] = useState("");


  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setError("");
    if (!email) {
      setError("Please fill in all fields.");
      return;
    }
    try {
      const res = await fetch("/api/auth/forgotpassword", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        // Redirect to dashboard or another protected page upon successful login
        setSuccess(data.message);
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
                {
                    success ? (
                        <>
                            <div className="alert alert-success" role="alert">
                                {success}
                            </div>
                            <button className="login-button" for="user-signin" type="submit" onClick={
                                () => router.push("/store/login")
                            }>Log In</button>

                        </>
                    ) : (
                        <>
                            <div className="common-user-form-wrap">
                            <h1>Forgot Your Password?</h1>
                            {error && <p style={{color: "red"}}>{error}</p>}
                            <form id="user-signin" onSubmit={handleForgotPassword}>
                                <label>Enter Your Email*</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Email"
                                    required
                                />
                            </form>
            
                            </div>
                            <button className="login-button" for="user-signin" type="submit" onClick={handleForgotPassword}>Get Password</button>
                        </>
                    )
                }
              
            </div>
          </div>
        </div>
      </div>

    </>
  );
}