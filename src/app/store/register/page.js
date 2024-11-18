"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from "next/link";

function isValidPhoneNumber(phoneNumber) {
    const regex = /^01\d{9}$/;
    return regex.test(phoneNumber);
}

export default function Register() {

    const [step, setStep] = useState(1);

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    const [otp, setOtp] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");


    const [error, setError] = useState("");
    const router = useRouter();

    const handleotp = async (e) => {
        e.preventDefault();
        setError("");
        if (!firstName || !lastName || !email || !phone) {
            setError("Please fill in all fields.");
            return;
        }
        if (!isValidPhoneNumber(phone)) {
            setError("Please enter a valid phone number.");
            return;
        }

        try {
            const res = await fetch("/api/auth/sendotp", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email }),
            });

            const data = await res.json();

            if (res.ok) {
                setStep(2);
            } else {
                setError(data.message || "An error occurred. Please try again.");
            }
        } catch (err) {
            setError("An error occurred. Please try again.");
        }
    }

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        if (!otp || !password || !confirmPassword) {
            setError("Please fill in all fields.");
            return;
        }
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        try {
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ firstName, lastName, email, phone, otp, password }),
            });

            const data = await res.json();

            if (res.ok) {
                router.push("/store");
            } else {
                setError(data.message || "An error occurred. Please try again.");
            }
        } catch (err) {
            setError("An error occurred. Please try again.");
        }
    }

    
    if (step === 1) {
        return (
            <>
                <div className="login-page-wrap p-t-65">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-xl-7">
                                <div className="common-user-form-wrap">
                                    <h1>Register Account</h1>
                                    {error && <p style={{ color: "red" }}>{error}</p>}
                                    <form id="user-signin" onSubmit={handleotp}>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <label>First Name*</label>
                                                <input
                                                    type="text"
                                                    value={firstName}
                                                    onChange={(e) => setFirstName(e.target.value)}
                                                    placeholder="First Name Here"
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-6">
                                                <label>Last Name*</label>
                                                <input
                                                    type="text"
                                                    value={lastName}
                                                    onChange={(e) => setLastName(e.target.value)}
                                                    placeholder="Last Name Here"
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <label>Email*</label>
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="E-mail Here"
                                            required
                                        />
                                        <label>Phone*</label>
                                        <input
                                            type="tel"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            placeholder="Phone no Here"
                                            maxLength={11}
                                            required
                                        />
                                    </form>

                                </div>
                                <button className="login-button" for="user-signin" type="submit" onClick={handleotp}>Continue</button>
                                <div className='bar-container'>
                                    <div className='bars'></div>
                                    <p className='bar-message'>Already have an account?</p>
                                    <div className='bars'></div>
                                </div>

                                <div className="center-items-div">
                                    <p className='subtext-small'>If you already have an account with us, please login at the &nbsp;<Link href="/store/login" className='subtext-link'>login page</Link>.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </>
        )
    } else if (step === 2) {
        return (
            <>
                <div className="login-page-wrap p-t-65">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-xl-7">
                                <div className="common-user-form-wrap">
                                    <h1>Register Account</h1>
                                    <p>We&apos;ve send a verification code to your Email - {email}</p>
                                    {error && <p style={{ color: "red" }}>{error}</p>}
                                    <form id="user-signin" onSubmit={handleRegister}>
                                        <label>OTP*</label>
                                        <input
                                            type="text"
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value)}
                                            placeholder="OTP Here"
                                            required

                                        />
                                        <label>Password*</label>
                                        <input
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Password Here"
                                            required
                                        />
                                        <label>Confirm Password*</label>
                                        <input
                                            type="password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            placeholder="Confirm Password Here"
                                            required
                                        />
                                    </form>

                                </div>

                                <button className="login-button" for="user-signin" type="submit" onClick={handleRegister}>Continue</button>
                                <button className="register-button" for="user-signin" type="submit" onClick={()=>{
                                    setStep(1);
                                }}>Back</button>

                            </div>
                        </div>
                    </div>
                </div>
            </>
        )
    }
}