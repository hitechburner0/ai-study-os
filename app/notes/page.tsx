"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import AddNoteModal from "@/components/AddNoteModal";
import NoteCard from "@/components/NoteCard";

import { checkAuth } from "@/lib/auth";
import { addNote, getNotes, deleteNote } from "@/lib/notes";

export default function NotesPage() {
  const [user, setUser] = useState<any>(null);
  const [notes, setNotes] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = checkAuth(async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);

        const data = await getNotes(currentUser.uid);
        setNotes(data);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleAddNote = async (
    title: string,
    content: string
  ) => {
    if (!user) return;

    await addNote(user.uid, title, content);

    const data = await getNotes(user.uid);
    setNotes(data);
  };

  const handleDelete = async (id: string) => {
    await deleteNote(id);

    if (user) {
      const data = await getNotes(user.uid);
      setNotes(data);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 flex">
      <Sidebar />

      <section className="flex-1 p-10">
        <Navbar
          email={user?.email || "Loading..."}
          onLogout={() => alert("Logout")}
        />

        <div className="mt-8">
          <AddNoteModal onAdd={handleAddNote} />
        </div>

        <h2 className="text-3xl font-bold mt-10 mb-6">
          My Notes
        </h2>

        {notes.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl shadow text-center">
            No Notes Found
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                title={note.title}
                content={note.content}
                onDelete={() => handleDelete(note.id)}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}