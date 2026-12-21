import Account from "../components/Account";
import { useSelector } from "react-redux";
import EditNameForm from "../components/EditNameForm";

// Temporary account data based on the original design
const accounts = [
  {
    id: 1,
    title: "Argent Bank Checking (x8349)",
    amount: "$2,082.79",
    description: "Available Balance",
  },
  {
    id: 2,
    title: "Argent Bank Savings (x6712)",
    amount: "$10,928.42",
    description: "Available Balance",
  },
  {
    id: 3,
    title: "Argent Bank Credit Card (x8349)",
    amount: "$184.30",
    description: "Current Balance",
  },
];

function Profile({ isEditing, setIsEditing }) {
  // Retrieve the authenticated user from Redux
  const user = useSelector((state) => state.auth.user);

  return (
    <main className={`main ${isEditing ? "profile-editing" : "bg-dark"}`}>
      {/* Display the welcome section or the editing form */}
      <div className="header">
        {isEditing ? (
          <>
            <h1>Edit user info</h1>

            <EditNameForm user={user} onCancel={() => setIsEditing(false)} />
          </>
        ) : (
          <>
            <h1>
              Welcome back
              <br />
              {user.firstName} {user.lastName}!
            </h1>

            <button
              type="button"
              className="edit-button"
              onClick={() => setIsEditing(true)}
            >
              Edit Name
            </button>
          </>
        )}
      </div>

      {/* Display all bank accounts dynamically */}
      <h2 className="sr-only">Accounts</h2>

      {accounts.map((account) => (
        <Account
          key={account.id}
          title={account.title}
          amount={account.amount}
          description={account.description}
          isEditing={isEditing}
        />
      ))}
    </main>
  );
}

export default Profile;
