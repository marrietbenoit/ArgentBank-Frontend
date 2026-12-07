import Account from '../components/Account'

// Temporary account data based on the original design
const accounts = [
  {
    id: 1,
    title: 'Argent Bank Checking (x8349)',
    amount: '$2,082.79',
    description: 'Available Balance'
  },
  {
    id: 2,
    title: 'Argent Bank Savings (x6712)',
    amount: '$10,928.42',
    description: 'Available Balance'
  },
  {
    id: 3,
    title: 'Argent Bank Credit Card (x8349)',
    amount: '$184.30',
    description: 'Current Balance'
  }
]

function Profile() {
  return (
    <main className="main bg-dark">

      {/* User welcome section */}
      <div className="header">
        <h1>
          Welcome back
          <br />
          Tony Stark!
        </h1>

        <button type="button" className="edit-button">
          Edit Name
        </button>
      </div>

      {/* Display all bank accounts dynamically */}
      <h2 className="sr-only">Accounts</h2>

      {accounts.map((account) => (
        <Account
          key={account.id}
          title={account.title}
          amount={account.amount}
          description={account.description}
        />
      ))}

    </main>
  )
}

export default Profile