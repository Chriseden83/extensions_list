import RemoveBtn from "./RemoveBtn";
import ToggleSwitch from "./ToggleSwitch";

const ExtensionItem = ({ extension, onToggle, onDelete }) => {
  return (
    <article className="flex h-50 flex-col justify-between rounded-2xl bg-(--color-secondary-light) p-5">
      <div className="flex items-start space-x-4">
        <img src={extension.logo} alt={`${extension.name} Icon`} />
        <div className="flex flex-col text-(--color-text)">
          <h2 className="text-preset-2">{extension.name}</h2>
          <p className="text-[15px]">{extension.description}</p>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <RemoveBtn onDelete={() => onDelete(extension.name)} />
        <ToggleSwitch
          isActive={extension.isActive}
          onToggle={() => onToggle(extension.name)}
          id={extension.name}
        />
      </div>
    </article>
  );
};

export default ExtensionItem;
