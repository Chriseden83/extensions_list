import { useState } from "react";
import data from "../data.json";
import FilterButton from "../components/FilterButton";
import ExtensionItem from "../components/ExtensionItem";

const ExtensionList = () => {
  const [extensions, setExtensions] = useState(data);
  const [selectedFilter, setSelectedFilter] = useState("All");

  // FilteredItems
  const filteredItems = extensions.filter((extension) => {
    if (selectedFilter === "Active") {
      return extension.isActive;
    } else if (selectedFilter === "Inactive") {
      return !extension.isActive;
    } else {
      return true;
    }
  });

  // ToggleHandler
  const toggleHandler = (name) => {
    setExtensions((prevExtensions) =>
      prevExtensions.map((ext) =>
        ext.name === name ? { ...ext, isActive: !ext.isActive } : ext,
      ),
    );
  };

  // RemoveHandler
  const removeHandler = (name) => {
    setExtensions((prevExtensions) =>
      prevExtensions.filter((ext) => ext.name !== name),
    );
  };

  return (
    <div className="mx-auto flex max-w-6xl flex-col justify-center">
      <div className="mt-6 flex flex-col items-center justify-center sm:flex-row sm:justify-between">
        <h1 className="text-2xl font-bold text-(--color-text)">
          Extensions List
        </h1>
        <div className="mt-4 flex space-x-2 sm:mt-0">
          {["All", "Active", "Inactive"].map((filter, index) => (
            <FilterButton
              key={index}
              label={filter}
              isActive={selectedFilter === filter}
              onClick={() => setSelectedFilter(filter)}
            />
          ))}
        </div>
      </div>
      {/* List Here */}
      <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((extension) => (
          <ExtensionItem
            key={extension.name}
            extension={extension}
            onToggle={toggleHandler}
            onDelete={removeHandler}
          />
        ))}
      </div>
    </div>
  );
};

export default ExtensionList;
