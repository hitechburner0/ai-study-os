type Props = {
    title: string;
    content: string;
    onDelete: () => void;
  };
  
  export default function NoteCard({
    title,
    content,
    onDelete,
  }: Props) {
    return (
      <div className="bg-white rounded-2xl shadow p-6">
  
        <h2 className="text-2xl font-bold">
          {title}
        </h2>
  
        <p className="text-gray-600 mt-3">
          {content}
        </p>
  
        <button
          onClick={onDelete}
          className="mt-6 bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
        >
          Delete
        </button>
  
      </div>
    );
  }