const ToggleSwitch = ({ isActive, onToggle, id }) => {
  return (
    <div className="relative inline-block h-5 w-9">
      <input
        checked={isActive}
        onClick={onToggle}
        id={id}
        type="checkbox"
        className={`h-5 w-9 cursor-pointer appearance-none rounded-full transition-colors duration-300 ${isActive ? "bg-(--color-toggle-active)" : "bg-(--color-toggle-inactive)"}`}
      />
      <label
        htmlFor={id}
        className={`absolute top-0.5 left-0.5 h-4 w-4 cursor-pointer rounded-full bg-white shadow-sm transition-transform duration-300 ${
          isActive
            ? "translate-x-4 border-transparent"
            : "translate-x-0 border border-slate-300"
        }`}
      ></label>
    </div>
  );
};

export default ToggleSwitch;
