const RemoveBtn = ({ onDelete }) => {
  return (
    <div
      onClick={onDelete}
      className="text-preset-1 cursor-pointer rounded-full border border-(--color-border) px-4 py-1.5 text-(--color-text)"
    >
      Remove
    </div>
  );
};

export default RemoveBtn;
