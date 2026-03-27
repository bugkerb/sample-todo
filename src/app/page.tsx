"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

const STORAGE_KEY = "sample-next-todos";

export default function Home() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState<Todo[]>(() => {
    if (typeof window === "undefined") return [];
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    try {
      return JSON.parse(saved) as Todo[];
    } catch {
      localStorage.removeItem(STORAGE_KEY);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    console.log(todos);
  }, [todos]);

  const remaining = useMemo(
    () => todos.filter((todo) => !todo.completed).length,
    [todos],
  );

  const addTodo = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: trimmed,
      completed: false,
    };

    setTodos((current) => [newTodo, ...current]);
    setText("");
  };

  const toggleTodo = (id: string) => {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const removeTodo = (id: string) => {
    setTodos((current) => current.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos((current) => current.filter((todo) => !todo.completed));
  };

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <section className="mx-auto w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Todo List</h1>
        <p className="mt-1 text-sm text-slate-500">
          เหลือ {remaining} งานจากทั้งหมด {todos.length} งาน
        </p>

        <form className="mt-5 flex gap-2" onSubmit={addTodo}>
          <input
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="เพิ่มงานใหม่..."
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none ring-blue-200 transition focus:ring-2"
          />
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700"
          >
            เพิ่ม
          </button>
        </form>

        <ul className="mt-5 space-y-2">
          {todos.length === 0 && (
            <li className="rounded-lg border border-dashed border-slate-300 p-3 text-center text-sm text-slate-500">
              ยังไม่มีงานในรายการ
            </li>
          )}

          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center gap-3 rounded-lg border border-slate-200 p-3"
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="size-4"
              />
              <span
                className={`flex-1 ${
                  todo.completed ? "text-slate-400 line-through" : "text-slate-800"
                }`}
              >
                <p dangerouslySetInnerHTML={{ __html: todo.text }} />
              </span>
              <button
                onClick={() => removeTodo(todo.id)}
                className="rounded-md px-2 py-1 text-sm text-red-600 transition hover:bg-red-50"
              >
                ลบ
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex justify-end">
          <button
            onClick={clearCompleted}
            className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
          >
            ล้างงานที่เสร็จแล้ว
          </button>
        </div>
      </section>
    </main>
  );
}
