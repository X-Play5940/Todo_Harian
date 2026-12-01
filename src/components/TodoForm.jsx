import { useState } from 'react';

function TodoForm({ onAddTodo }) {
  const [teks, setTeks] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!teks.trim()) return;
    onAddTodo(teks);
    setTeks('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '16px' }}>
      <input
        type="text"
        placeholder="Tulis tugas harian..."
        value={teks}
        onChange={(e) => setTeks(e.target.value)}
      />
      <button type="submit">Tambah</button>
    </form>
  );
}

export default TodoForm;