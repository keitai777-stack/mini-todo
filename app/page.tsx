"use client";

import { useState, useEffect } from "react";

type Todo = {
  id: number;
  text: string;
};

export default function Home() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // ① 画面を開いたときに、localStorageからデータを読み込む
  useEffect(() => {
    const saved = localStorage.getItem("mini-todos");
    if (saved) {
      setTodos(JSON.parse(saved));
    }
    setIsLoaded(true);
  }, []);

  // ② todosの中身が変わるたびに、localStorageに保存する
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("mini-todos", JSON.stringify(todos));
    }
  }, [todos, isLoaded]);

  // 追加する処理
  const addTodo = () => {
    if (!input.trim()) return;
    const newTodo: Todo = {
      id: Date.now(),
      text: input.trim(),
    };
    setTodos([...todos, newTodo]);
    setInput("");
  };

  // 削除する処理
  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <main className="min-h-screen bg-zinc-50 flex flex-col items-center p-8">
      <div className="w-full max-w-md bg-white rounded-xl shadow p-6">
        <h1 className="text-2xl font-bold mb-4 text-zinc-800">ミニToDo</h1>

        {/* 入力欄と追加ボタン */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="やることを入力..."
            className="flex-1 border border-zinc-300 rounded-lg px-3 py-2 text-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={addTodo}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700"
          >
            追加
          </button>
        </div>

        {/* ToDo一覧 */}
        {todos.length === 0 ? (
          <p className="text-zinc-400 text-sm text-center">まだタスクがありません</p>
        ) : (
          <ul className="space-y-2">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center justify-between bg-zinc-100 rounded-lg px-3 py-2"
              >
                <span className="text-zinc-800">{todo.text}</span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-red-500 text-sm hover:text-red-700"
                >
                  削除
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
