"use client";

import { FormEvent, useState } from "react";
import { api, useMutation, useQuery } from "@repo/convex/client";

export default function Home() {
  const [text, setText] = useState("");
  const tasks = useQuery(api.tasks.get);

  const createTask = useMutation(api.tasks.create);
  const toggleTask = useMutation(api.tasks.toggle);
  const removeTask = useMutation(api.tasks.remove);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = text.trim();
    if (!value) return;
    await createTask({ text: value });
    setText("");
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col gap-4 p-6">
      <h1 className="text-2xl font-semibold">Tasks</h1>

      <form onSubmit={onSubmit} className="flex gap-2">
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="w-full rounded border px-3 py-2"
          placeholder="Add a task"
        />
        <button type="submit" className="rounded border px-3 py-2">
          Add
        </button>
      </form>

      <div className="flex flex-col gap-2">
        {tasks?.map((task) => (
          <div
            key={task._id}
            className="flex items-center justify-between rounded border px-3 py-2"
          >
            <button
              onClick={() => toggleTask({ id: task._id })}
              className={task.isCompleted ? "line-through opacity-60" : ""}
            >
              {task.text}
            </button>
            <button onClick={() => removeTask({ id: task._id })}>Delete</button>
          </div>
        ))}
      </div>
    </main>
  );
}