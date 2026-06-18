export default function CategoryFilter({
    categories,
    selectedCategory,
    onCategoryChange
  }) {
    return (
      <div>
        <button
          onClick={() => onCategoryChange('')}
        >
          Wszystkie
        </button>
  
        {categories.map(category => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
    );
  }