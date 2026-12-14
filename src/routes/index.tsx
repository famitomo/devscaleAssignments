import { createNote, getNotes } from "#/features/note/service";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Home,
  loader: () => getNotes(),
});

function Home() {
  const router = useRouter();
  const notes = Route.useLoaderData();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  async function createNoteHandler() {
    await createNote({
      data: {
        title: title,
        content: content,
      },
    });

    setTitle("");
    setContent("");
    await router.invalidate();
  }

  return (
    <div className="p-8 space-y-8 bg-neutral-200">
      <h1 className="text-center text-2xl font-bold mb-1">TODO LIST</h1>
      <section>
        <div className="bg-neutral-200 space-y-1">
          {notes.map((note) => {
            return (
              <div className="border p-2 rounded" key={note.id}>
                {note.title}
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-2 bg-neutral-200">
        <h2 className="text-2xl text-center font-bold mb-2">Create todolist</h2>
        <p className="text-lg  mb-2">Title: </p>
        <input
          placeholder="Title"
          className="border border-neutral-800 p-2 rounded-lg block w-full"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
        />
        <p className="text-lg mb-2">Content: </p>
        <textarea
          placeholder="Content"
          className="border border-neutral-800 p-2 rounded-lg block w-full"
          onChange={(e) => setContent(e.target.value)}
          value={content}
        ></textarea>
        <button
          className="bg-blue-500 text-white p-2 rounded-lg"
          onClick={createNoteHandler}
        >
          Create Note
        </button>
      </section>
    </div>
  );
}
