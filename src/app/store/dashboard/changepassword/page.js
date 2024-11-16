// /store/dashboard/editprofile
'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ChangePassword () {
    const [oldpassword, setOldPassword] = useState('');
    const [newpassword, setNewPassword] = useState('');
    const [cnfrm_new_pass, setCnfrmNewPass] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const router = useRouter();

    const goBack = () => {
        if (typeof window !== "undefined") {
            window.history.back();
        }
    }

    const saveChanges = async (e) => {
        e.preventDefault();
        setLoading(true);
        if (!oldpassword || !newpassword || !cnfrm_new_pass) {
            setError('All fields are required');
            setLoading(false);
            return;
        }
        if (newpassword !== cnfrm_new_pass) {
            setError('Passwords do not match');
            setLoading(false);
            return;
        }

        const response = await fetch('/api/store/profile/changepassword', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ oldpassword, newpassword}),
        })

        if (response.ok) {
            alert('Password updated successfully');
            router.push('/store/dashboard');
        } else {
            

            const data = await response.json();
            setError(data.message);
        }
        setLoading(false);
    }


    return (
        <>

            <div className="dashboard-change-password">
                <div className="edit-profile-form-wrapper">
                    <h2>Change Password</h2>
                    {error && <div className="alert alert-danger">{error}</div>}
                    <form>
                        
                        <div className="form-group-layout">
                            <div className="form-group">
                                <label htmlFor="old_password">Old Password*</label>
                                <input type="password" id="old_password" name="old_password" placeholder="Old Password Here"
                                        value={oldpassword} onChange={(e) => setOldPassword(e.target.value)}
                                       required/>
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="new_password">New Password*</label>
                            <input type="password" id="new_password" name="new_password" placeholder="New Password Here"
                                    value={newpassword} onChange={(e) => setNewPassword(e.target.value)}
                                   required/>
                        </div>

                        <div className="form-group">
                            <label htmlFor="cnfrm_new_pass">Confirm New Password*</label>
                            <input type="password" id="cnfrm_new_pass" name="cnfrm_new_pass"
                                    value={cnfrm_new_pass} onChange={(e) => setCnfrmNewPass(e.target.value)}
                                   placeholder="Confirm New Password Here" required/>
                        </div>

                        <div className="edit-from-button-wrap p-t-35">
                            <button type="button" onClick={goBack}>Go Back</button>
                            <button className="save-btn" type="submit" onClick={saveChanges}>Save Changes</button>
                        </div>
                    </form>

                </div>
            </div>
        </>
    );
}