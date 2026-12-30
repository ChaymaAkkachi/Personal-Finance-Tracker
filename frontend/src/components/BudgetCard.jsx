export default function BudgetCard({ budget, spent, onEdit, onDelete }) {
  const remaining = budget.amount - spent;

  return (
    <div className="card">
      <h3>{budget.category?.name}</h3>
      <p>{budget.month}/{budget.year}</p>
      <p>Budget: {budget.amount}</p>
      <p>Spent: {spent}</p>

      {remaining >= 0 ? (
        <p className="income">Left: {remaining}</p>
      ) : (
        <p className="expense">Over budget by {-remaining}</p>
      )}

      <button onClick={() => onEdit(budget)}>Edit</button>
      <button onClick={() => onDelete(budget._id)}>Delete</button>
    </div>
  );
}