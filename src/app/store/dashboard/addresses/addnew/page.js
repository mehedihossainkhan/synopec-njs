// /store/dashboard/addresses/addnew

export default function AddNewAddress() {
    return (
        <div class="dashboard-address-add-new">
            <div class="edit-profile-form-wrapper">
                <h2>My Addresses</h2>
                <form>
                    <div class="form-group-layout">
                        <div class="form-group">
                            <label for="name">Name*</label>
                            <input type="text" id="name" name="old_password" placeholder="Name"
                                   required/>
                        </div>
                        <div class="form-group">
                            <label for="phone">Phone*</label>
                            <input type="tel" id="phone" name="phone" placeholder="Number"
                                   required/>
                        </div>
                    </div>


                    <div class="form-group">
                        <label for="district">District*</label>
                        <input type="text" id="district" name="district"
                               placeholder="Type Here" required/>
                    </div>
                    <div class="form-group">
                        <label for="city">City*</label>
                        <input type="text" id="city" name="city"
                               placeholder="Type Here" required/>
                    </div>
                    <div class="form-group">
                        <label for="address">Address*</label>
                        <input type="text" id="address" name="address"
                               placeholder="Type here" required/>
                    </div>
                    <div class="form-group">
                        <label for="postcode">Postcode/Zip Code*</label>
                        <input type="number" id="postcode" name="postcode"
                               placeholder="Type here" required/>
                    </div>
                    <div class="form-group">
                        <label for="note">Note (optional)</label>
                        <input type="text" id="note" name="note"
                               placeholder="Type here" required/>
                    </div>
                    <label>Select a label for effective delivery:</label>
                    <div class="label-select-wrap">

                        <div class="address-select">
                            <input type="radio" id="address-radio" name="address-radio"/>
                            <label for="address-radio">
                                <img src="/img/vector/vector-26.svg" alt=""/>
                                Home
                            </label>
                        </div>
                        <div class="address-select">
                            <input type="radio" id="address-radio-2" name="address-radio"/>
                            <label for="address-radio-2">
                                <img src="/img/vector/vector-27.svg" alt=""/>
                                Office
                            </label>
                        </div>
                    </div>
                    <div class="edit-from-button-wrap p-t-35">
                        <button type="button" onClick="goBack()">Go Back</button>
                        <button class="save-btn" type="submit">Save Changes</button>
                    </div>
                </form>

            </div>
        </div>
    )
}