// /store/dashboard/editprofile

export default function ChangePassword () {
    return (
        <>

            <div class="dashboard-change-password">
                <div class="edit-profile-form-wrapper">
                    <h2>Change Password</h2>
                    <form>
                        <div class="form-group-layout">
                            <div class="form-group">
                                <label for="old_password">Old Password*</label>
                                <input type="text" id="old_password" name="old_password" placeholder="Old Password Here"
                                       required/>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="new_password">New Password*</label>
                            <input type="text" id="new_password" name="new_password" placeholder="New Password Here"
                                   required/>
                        </div>

                        <div class="form-group">
                            <label for="cnfrm_new_pass">Confirm New Password*</label>
                            <input type="text" id="cnfrm_new_pass" name="cnfrm_new_pass"
                                   placeholder="Confirm New Password Here" required/>
                        </div>

                        <div class="edit-from-button-wrap p-t-35">
                            <button type="button" onClick="goBack()">Go Back</button>
                            <button class="save-btn" type="submit">Save Changes</button>
                        </div>
                    </form>

                </div>
            </div>
        </>
    );
}