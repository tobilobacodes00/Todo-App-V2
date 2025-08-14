import { IoMdDocument } from "react-icons/io"; // Notes icon
import { FiTrash2 } from "react-icons/fi"; // Trash
import moment from "moment";

const NoteList = ({ notes, deleteNote }) => {
  if (notes.length === 0) {
    return (
      <div className="max-w-lg mx-auto mt-10 p-10 bg-white rounded-lg shadow-lg flex flex-col items-center justify-center gap-3">
      <IoMdDocument className="text-green-400 w-12 h-12" />
      <p className="text-lg font-medium text-green-400">No Todos Yet</p>
      <p className="text-sm text-gray-500">Create your first todo to get started</p>
    </div>
    );
  }

  return (
    <div className="space-y-4">
      {notes.map((note) => {
        let borderColor;
        switch (note.priority) {
          case "High":
            borderColor = "border-l-red-700";
            break;
          case "Medium":
            borderColor = "border-l-orange-500";
            break;
          case "Low":
            borderColor = "border-l-green-500";
            break;
          default:
            borderColor = "border-l-orange-500";
        }

        return (
          <div className='max-w-lg mx-auto p-6 bg-gray-100 rounded-lg '>
          <div
            key={note.id}
            className={`p-4 bg-white rounded-lg shadow-md border-l-4 ${borderColor}`}
          >
            <h3 className="text-lg font-bold">{note.title}</h3>
            <p className="text-sm text-gray-600">
              <strong>Time Added: </strong> {moment(note.time).format("h:mm A")} ({moment(note.time).fromNow()})
            </p>
            <p className="text-sm text-gray-600">
              <strong>Category: </strong> {note.category}
            </p>
            <p className="text-sm text-gray-600">
              <strong>Priority: </strong> {note.priority}
            </p>
            <p className="mt-2">{note.description}</p>

            <button
              onClick={() => deleteNote(note.id)}
              className="mt-3 text-red-500 cursor-pointer transition hover:text-red-700"
            >
              <FiTrash2 className="text-red-500 inline w-5 h-5 mb-1 " />
              Delete
            </button>
          </div>
          </div>
        );
      })}
    </div>
  );
};

export default NoteList;
