// /store/dashboard/changepassword
'use client';
import  { useState } from 'react';
import { useRouter } from 'next/navigation';
import { set } from 'lodash';
export default function EditProfile(){
    const [firstname, setFirstname] = useState('');
    const [lastname, setLastname] = useState('');
    const [phone, setPhone] = useState('');
    const [loading , setLoading] = useState(false);
    const router = useRouter();

    const goBack = () => {
        window.history.back();
    }

    const saveChanges = async (e) => {
        e.preventDefault();
        setLoading(true);

        const response = await fetch('/api/store/profile/updateprofile', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ firstname, lastname, phone }),
        });

        if (response.ok) {
            alert('Profile updated successfully');
            router.push('/store/dashboard');
        }
        else {
            alert('Failed to update profile');
        }
        setLoading(false);
    }
    

    return (
        <div class="dashboard-edit-profile">
            <div class="edit-profile-form-wrapper">
                <h2>Edit Profile</h2>
                <form>
                    <div class="form-group-layout">
                        <div class="form-group">
                            <label for="firstname">First Name*</label>
                            <input type="text" id="firstname" name="firstname" placeholder="James Herbert"
                                    value={firstname} onChange={(e) => setFirstname(e.target.value)}
                                   required/>
                        </div>
                        <div class="form-group">
                            <label for="lastname">Last Name*</label>
                            <input type="text" id="lastname" name="lastname" placeholder="Bond"
                                    value={lastname} onChange={(e) => setLastname(e.target.value)}
                            required/>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="phone">Phone*</label>
                        <input type="tel" id="phone" name="phone" placeholder="0 17XX XXX XXX"
                                value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={11}
                        required/>
                    </div>

                    <div class="edit-from-button-wrap p-t-35">
                        <button type="button" onClick={goBack}>Go Back</button>
                        <button class="save-btn" type="submit" 
                                onClick={saveChanges} disabled={loading}
                        >Save Changes</button>
                    </div>
                </form>

            </div>
        </div>
    )
}