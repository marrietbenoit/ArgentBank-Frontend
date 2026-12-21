function Account({ title, amount, description, isEditing }) {
  return (
    <section className={`account ${isEditing ? 'account-editing' : ''}`}>

      {/* Account information */}
      <div className="account-content-wrapper">
        <h3 className="account-title">{title}</h3>

        <p className="account-amount">{amount}</p>

        <p className="account-amount-description">
          {description}
        </p>
      </div>

      {/* Transaction button */}
      <div className="account-content-wrapper cta">
        <button
          type="button"
          className="transaction-button"
          aria-label={`View transactions for ${title}`}
        >
          {isEditing ? (
            <i className="fa fa-chevron-right" aria-hidden="true"></i>
          ) : (
            'View transactions'
          )}
        </button>
      </div>

    </section>
  )
}

export default Account