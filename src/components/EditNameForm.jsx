import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateProfile, clearUpdateError } from '../redux/authSlice'

function EditNameForm({ user, onCancel }) {
  // Store the username while the user is editing
  const [userName, setUserName] = useState(user.userName);

  // Connect the form to Redux
  const dispatch = useDispatch();

  // Clear previous errors when opening editing form
useEffect(() => {
  dispatch(clearUpdateError())
}, [dispatch])

  // Retrieve the profile update status
  const { isUpdating, updateError } = useSelector((state) => state.auth);

  // Clear the error and close the editing form
function handleCancel() {
  dispatch(clearUpdateError())
  onCancel()
}
  // Submit new username and close the form on success
  async function handleSubmit(event) {
    event.preventDefault();
    // Prevent empty usernames and duplicate submissions
    if (!userName.trim() || isUpdating) {
      return;
    }
    try {
      await dispatch(updateProfile(userName.trim())).unwrap();

      onCancel();
    } catch {
      // Error  already handled by Redux
    }
  }

  return (
    <form className="edit-name-form" onSubmit={handleSubmit}>
      <div className="edit-input-wrapper">
        <label htmlFor="userName">User name:</label>
        <input
          type="text"
          id="userName"
          value={userName}
          onChange={(event) => setUserName(event.target.value)}
          disabled={isUpdating}
          required
        />
      </div>

      <div className="edit-input-wrapper">
        <label htmlFor="firstName">First name:</label>
        <input type="text" id="firstName" value={user.firstName} disabled />
      </div>

      <div className="edit-input-wrapper">
        <label htmlFor="lastName">Last name:</label>
        <input type="text" id="lastName" value={user.lastName} disabled />
      </div>

      {/* Display the API error message */}
      {updateError && (
        <p className="edit-form-error" role="alert">
          {updateError}
        </p>
      )}
       <div className="edit-form-buttons">
  <button
    type="submit"
    className="edit-button"
    disabled={isUpdating || !userName.trim()}
  >
    {isUpdating ? 'Saving...' : 'Save'}
  </button>

  <button
    type="button"
    className="edit-button"
    onClick={handleCancel}
    disabled={isUpdating}
  >
    Cancel
  </button>
</div>
    </form>
  );
}

export default EditNameForm;
