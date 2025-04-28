export default function FilterBadge({
  label,
  onRemove,
}: {
  label: string | undefined;
  onRemove: () => void;
}) {
  return (
    <div className="bg-primary-yellow/20 px-3 py-1 rounded-full text-sm flex items-center">
      {label}
      <button
        onClick={onRemove}
        className="ml-2 text-gray-500 hover:text-black"
      >
        ✕
      </button>
    </div>
  );
}
