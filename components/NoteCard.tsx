type Props = {
  title: string;
  content: string;
  onDelete: () => void;
  onEdit: () => void;
};

export default function NoteCard({
  title,
  content,
  onDelete,
  onEdit,
}: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">

      <h2 className="text-2xl font-bold text-gray-800">
        {title}
      </h2>

      <p className="text-gray-600 mt-4 whitespace-pre-wrap">
        {content}
      </p>

      <div className="flex gap-3 mt-6">

        <button
          onClick={onEdit}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl"
        >
          ✏ Edit
        </button>

        <button
          onClick={onDelete}
          className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl"
        >
          🗑 Delete
        </button>

      </div>

    </div>
  );
}