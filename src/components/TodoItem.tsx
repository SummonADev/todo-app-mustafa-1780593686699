import { useState } from 'react';
import { Check, Trash2, Pencil, X, Save } from 'lucide-react';
import type { Todo } from '@/types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if (editText.trim()) {
      onEdit(todo.id, editText);
      setEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') handleCancel();
  };

  return (
    <div className="group flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm transition-all hover:shadow-md">
      <button
        onClick={() => onToggle(todo.id)}
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
          todo.completed
            ? 'border-emerald-500 bg-emerald-500 text-white'
            : 'border-gray-300 hover:border-indigo-400'
        }`}
        aria-label="Toggle todo"
      >
        {todo.completed && <Check size={14} />}
      </button>

      {editing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 rounded-lg border border-indigo-300 px-2 py-1 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          autoFocus
        />
      ) : (
        <span
          className={`flex-1 text-gray-800 transition-all ${
            todo.completed ? 'text-gray-400 line-through' : ''
          }`}
          onDoubleClick={() => setEditing(true)}
        >
          {todo.text}
        </span>
      )}

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {editing ? (
          <>
            <button
              onClick={handleSave}
              className="rounded-lg p-1.5 text-emerald-600 hover:bg-emerald-50 transition-colors"
              aria-label="Save"
            >
              <Save size={16} />
            </button>
            <button
              onClick={handleCancel}
              className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 transition-colors"
              aria-label="Cancel"
            >
              <X size={16} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setEditing(true)}
              className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 transition-colors"
              aria-label="Edit"
            >
              <Pencil size={16} />
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="rounded-lg p-1.5 text-red-500 hover:bg-red-50 transition-colors"
              aria-label="Delete"
            >
              <Trash2 size={16} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
