import { useState } from "react";

type NoteItem = {
  text: string;
};

function NoteApp() {
  const [input, setInput] = useState<string>("");
  const [note, setNote] = useState<NoteItem[]>([]);
  const [editIndex, setEditIndex] = useState(-1);

  function handleInput(event: React.ChangeEvent<HTMLInputElement>) {
    setInput(event.target.value);
  }

  function addNote() {
    if (input.trim() === "") return;

    if (editIndex !== -1) {
      const updatedNote = note.map((n, i) => {
        if (i === editIndex) {
          return { text: input };
        }
        return n;
      });

      setNote(updatedNote);
      setEditIndex(-1);
    } else {
      setNote([...note, { text: input }]);
    }

    setInput("");
  }

  function edittask(index: number) {
    setInput(note[index].text);
    setEditIndex(index);
  }

  function deleteNote(index: number) {
    const newNote: NoteItem[] = [];
    for (let i = 0; i < note.length; i++) {
      if (i !== index) {
        newNote.push(note[i]);
      }
    }
    setNote(newNote);
  }

  return (
    <div>
      <h2>Notes App</h2>
      <input
        type="text"
        value={input}
        onChange={handleInput}
        placeholder="Enter a note"
      />

      <button onClick={addNote}>{editIndex === -1 ? "Add" : "Update"}</button>

      <ul>
        {note.map((n, index) => (
          <li key={index}>
            {n.text}
            <button onClick={() => edittask(index)}>Edit</button>
            <button onClick={() => deleteNote(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NoteApp
