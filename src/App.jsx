import React from 'react'
import { useState, useEffect } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import Logo from './components/Logo';
import { MdOutlineTaskAlt } from "react-icons/md"; // Material Design

  

const App = () => {

  const [notes, setNotes] = useState(() => {
  try {
    const stored = localStorage.getItem('notes');
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error parsing notes from localStorage:", error);
    return [];
  }
});

useEffect(() => {
  localStorage.setItem('notes', JSON.stringify(notes));
}, [notes]);


  const deleteNote = (id) => {
      const confirmDelete = window.confirm('Are you sure you want to delete this todo?')
    setNotes(notes.filter((note) => note.id !== id))
  }

  return (
    <>
    <Logo />
    <h2 className="text-white text-4xl md:text-5xl font-extrabold mb-3 text-center drop-shadow-lg tracking-wide mt-10">Todo App<MdOutlineTaskAlt className="text-white w-12 h-12 gap-2 inline drop-shadow-lg" /></h2>
    <p className="md:text-xl text-white text-center mx-auto">Organize your tasks beautifully</p>

    <div className="max-w-lg mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-lg">
      
      <NoteForm notes={notes} setNotes={setNotes} />
    </div>
    <div className="max-w-lg mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-lg">
      
    <NoteList notes={notes} deleteNote={deleteNote} />
    </div>
    </>
  )
}

export default App