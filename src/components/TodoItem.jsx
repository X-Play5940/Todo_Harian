function TodoItem({ todo, onToggleTodo, onDeleteTodo }) {
  return (
    <li style={{ marginBottom: '8px' }}>
      <span
        onClick={() => onToggleTodo(todo.id)}
        style={{
          textDecoration: todo.selesai ? 'line-through' : 'none',
          cursor: 'pointer',
          marginRight: '10px',
        }}
      >
        {todo.teks}
      </span>
      <button onClick={() => onDeleteTodo(todo.id)}>Hapus</button>
    </li>
  );
}

export default TodoItem;