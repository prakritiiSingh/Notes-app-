import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  Link
} from "react-router-dom";

// --- Pages ---
function LoginPage({ setAuthenticated }) {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const saved = JSON.parse(localStorage.getItem("users")) || [];
    const found = saved.find((u) => u.id === id && u.password === password);
    if (found) {
      setAuthenticated(true);
      navigate("/notes");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-pink-100">
      <img src="/logo.png" alt="Logo" className="w-24 mb-4" />
      <h1 className="text-3xl font-bold text-purple-600 mb-4">Login</h1>
      <input className="mb-2 p-2 border rounded" type="text" placeholder="ID" value={id} onChange={(e) => setId(e.target.value)} />
      <input className="mb-2 p-2 border rounded" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button className="bg-purple-500 text-white px-4 py-2 rounded" onClick={handleLogin}>Login</button>
      <p className="mt-2 text-sm">New user? <Link to="/register" className="text-blue-500 underline">Register here</Link></p>
    </div>
  );
}

function RegisterPage() {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = () => {
    if (!id || !password) return;
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push({ id, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registered successfully!");
    navigate("/");
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-yellow-100">
      <h1 className="text-3xl font-bold text-purple-600 mb-4">Register</h1>
      <input className="mb-2 p-2 border rounded" type="text" placeholder="ID" value={id} onChange={(e) => setId(e.target.value)} />
      <input className="mb-2 p-2 border rounded" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button className="bg-green-500 text-white px-4 py-2 rounded" onClick={handleRegister}>Register</button>
    </div>
  );
}

function NotesListPage({ notes }) {
  return (
    <div className="p-6 bg-blue-100 min-h-screen">
      <h1 className="text-2xl font-bold text-center mb-4">My Notes</h1>
      <div className="flex justify-center mb-4">
        <Link to="/new" className="bg-green-500 text-white px-4 py-2 rounded">+ Add Note</Link>
      </div>
      <ul className="grid gap-4">
        {notes.map((note, index) => (
          <li key={index} className="bg-white p-4 rounded shadow">
            <Link to={`/note/${index}`} className="text-purple-700 font-semibold">
              {note.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function NoteDetailPage({ notes, deleteNote }) {
  const index = parseInt(window.location.pathname.split("/").pop());
  const note = notes[index];
  const navigate = useNavigate();

  if (!note) return <div className="p-8 text-center">Note not found</div>;

  return (
    <div className="min-h-screen bg-purple-50 p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-purple-700">{note.title}</h1>
        <button className="bg-red-500 text-white px-4 py-2 rounded" onClick={() => {
          deleteNote(index);
          navigate("/notes");
        }}>
          Delete
        </button>
      </div>
      <p className="bg-white p-4 rounded shadow">{note.content}</p>
    </div>
  );
}

function NewNotePage({ addNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleAdd = () => {
    if (!title.trim()) return;
    addNote({ title, content });
    navigate("/notes");
  };

  return (
    <div className="min-h-screen bg-green-100 p-8">
      <h1 className="text-2xl font-bold text-center mb-4">New Note</h1>
      <input className="mb-2 p-2 w-full border rounded" type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea className="mb-2 p-2 w-full border rounded h-40" placeholder="Content" value={content} onChange={(e) => setContent(e.target.value)} />
      <button className="bg-purple-500 text-white px-4 py-2 rounded w-full" onClick={handleAdd}>Save</button>
    </div>
  );
}

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [notes, setNotes] = useState(() => JSON.parse(localStorage.getItem("notes")) || []);

  const addNote = (note) => {
    const updated = [...notes, note];
    setNotes(updated);
    localStorage.setItem("notes", JSON.stringify(updated));
  };

  const deleteNote = (index) => {
    const updated = notes.filter((_, i) => i !== index);
    setNotes(updated);
    localStorage.setItem("notes", JSON.stringify(updated));
  };

  if (!authenticated) {
    return (
      <Router>
        <Routes>
          <Route path="/" element={<LoginPage setAuthenticated={setAuthenticated} />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/notes" element={<NotesListPage notes={notes} />} />
        <Route path="/new" element={<NewNotePage addNote={addNote} />} />
        <Route path="/note/:id" element={<NoteDetailPage notes={notes} deleteNote={deleteNote} />} />
        <Route path="/*" element={<NotesListPage notes={notes} />} />
      </Routes>
    </Router>
  );
}

export default App;
