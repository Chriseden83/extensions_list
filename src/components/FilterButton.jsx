const FilterButton = ({ label, isActive, onClick }) => {
  return (
    <button
      className={`cursor-pointer rounded-full border border-(--color-border) bg-(--color-btn-bg) px-4 py-1.5 ${isActive ? "border-none bg-(--color-danger) text-(--color-text-active)" : "text-(--color-text)"}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
};

export default FilterButton;
