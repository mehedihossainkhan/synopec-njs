// /store/dashboard/editprofile

export default function EditProfile () {
    return (
        <>
               <div class="dashboard-edit-profile">
                   <div class="edit-profile-form-wrapper">
                       <h2>Change Password</h2>
                       <form>
                           <div class="form-group-layout">
                               <div class="form-group">
                                   <label for="firstname">First Name*</label>
                                   <input type="text" id="firstname" name="firstname" placeholder="James Herbert" required/>
                               </div>
                               <div class="form-group">
                                   <label for="lastname">Last Name*</label>
                                   <input type="text" id="lastname" name="lastname" placeholder="Bond" required/>
                               </div>
                           </div>

                           <div class="form-group">
                               <label for="email">Email:</label>
                               <input type="email" id="email" name="email" placeholder="jamesbond007@gmail.com" required/>
                           </div>

                           <div class="form-group">
                               <label for="phone">Phone*</label>
                               <input type="tel" id="phone" name="phone" placeholder="+880 17XX XXX XXX" required/>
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