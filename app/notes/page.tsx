"use client";

import { useEffect, useState } from "react";

import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import AddNoteModal from "@/components/AddNoteModal";
import NoteCard from "@/components/NoteCard";

import { auth } from "@/lib/firebase";
import {
  addNote,
  deleteNote,
  getNotes,
} from "@/lib/firestore";

import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

type Note = {
  id: string;
  title: string;
  content: string;
};

export default function NotesPage() {

  const router = useRouter();

  const [email, setEmail] = useState("");

  const [notes, setNotes] = useState<Note[]>([]);

  const [search, setSearch] = useState("");

  const loadNotes = async () => {
    const data = await getNotes();
    setNotes(data as Note[]);
  };

  useEffect(() => {

    if (!auth.currentUser) {
      router.push("/login");
      return;
    }

    setEmail(auth.currentUser.email || "");

    loadNotes();

  }, []);

  const handleLogout = async () => {

    await signOut(auth);

    router.push("/login");

  };

  const handleAdd = async (
    title: string,
    content: string
  ) => {

    await addNote(title, content);

    loadNotes();

  };

  const handleDelete = async (
    id: string
  ) => {

    await deleteNote(id);

    loadNotes();

  };

  const filteredNotes = notes.filter((note) =>
    note.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (

    <main className="min-h-screen bg-slate-100 flex">

      <Sidebar />

      <section className="flex-1 p-10">

        <Navbar
          email={email}
          onLogout={handleLogout}
        />

        <div className="flex justify-between items-center mt-10">

          <div>

            <h1 className="text-4xl font-bold">
              📝 My Notes
            </h1>

            <p className="text-gray-500 mt-2">
              Manage all your study notes
            </p>

          </div>

          <input
            type="text"
            placeholder="Search Notes..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="border rounded-xl px-4 py-3 w-80"
          />

        </div>

        <div className="mt-10">

          <AddNoteModal
            onAdd={handleAdd}
          />

        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-10">
        
        
        {filteredNotes.length === 0 ? (

<div className="col-span-full bg-white rounded-2xl shadow p-10 text-center">

  <h2 className="text-2xl font-bold">
    📭 No Notes Found
  </h2>

  <p className="text-gray-500 mt-3">
    Create your first note to get started.
  </p>

</div>

) : (

filteredNotes.map((note) => (

  <NoteCard
  key={note.id}
  title={note.title}
  content={note.content}
  onDelete={() => handleDelete(note.id)}
  onEdit={() => alert("Edit feature coming in next step!")}
/>
))

)}

</div>

</section>

</main>

);
}