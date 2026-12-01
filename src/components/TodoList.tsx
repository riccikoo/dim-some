import { useTodos } from '../hooks/useTodos';

export function TodoList() {
  const { todos, loading } = useTodos();

  if (loading) return <p className="text-gray-500">Memuat data...</p>;

  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <li key={todo.id} className="p-3 bg-white rounded-lg shadow border">
          {todo.title}
        </li>
      ))}
    </ul>
  );
}
