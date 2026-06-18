export default function SortOptions({
    sortOption,
    onSortChange
  }) {
    return (
      <select
        value={sortOption}
        onChange={(e) =>
          onSortChange(e.target.value)
        }
      >
        <option value="default">
          Domyślne
        </option>
  
        <option value="price-asc">
          Cena rosnąco
        </option>
  
        <option value="price-desc">
          Cena malejąco
        </option>
  
        <option value="rating-desc">
          Ocena malejąco
        </option>
      </select>
    );
  }