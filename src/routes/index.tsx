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
    <div className="p-8 space-y-8">
      <section className="space-y-2">
        <input
          placeholder="Title"
          className="border border-neutral-300 p-2 rounded-lg block w-full"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
        />
        <textarea
          placeholder="Content"
          className="border border-neutral-300 p-2 rounded-lg block w-full"
          onChange={(e) => setContent(e.target.value)}
          value={content}
        ></textarea>
        <button
          className="bg-indigo-600 text-white p-2 rounded-lg"
          onClick={createNoteHandler}
        >
          Create Note
        </button>
      </section>
      <section>
        {notes.map((note) => {
          return <div key={note.id}>{note.title}</div>;
        })}
      </section>
    </div>
  );
}
