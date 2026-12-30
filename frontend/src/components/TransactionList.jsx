export default function TransactionList({ transactions, onEdit, onDelete }) {
  if (transactions.length === 0) {
    return <p>No transactions yet.</p>;
  }

  return (
    <ul>
      {transactions.map((t) => (
        <li key={t._id}>
          <strong>{t.title}</strong>
          <span className={t.type}>
            {t.type === 'income' ? '+' : '-'}{t.amount}
          </span>
          <span>{t.date}</span>
          <span>{t.category?.name}</span>

          {/* One small label per tag */}
          {t.tags.map((tag) => (
            <span key={tag._id} className="badge">{tag.name}</span>
          ))}

          {t.description && <p>{t.description}</p>}

          {/* Buttons appear only if the page gives the functions */}
          {onEdit && <button onClick={() => onEdit(t)}>Edit</button>}
          {onDelete && <button onClick={() => onDelete(t._id)}>Delete</button>}
        </li>
      ))}
    </ul>
  );
}