import React from 'react'

const FilterBar = (props) => {
  return (
    <div className="filter-bar">
        <button className={props.filter === "All" ? "pill active" : "pill"} onClick={() => props.onFilterChange("All")}>All</button>
        <button className={props.filter === "Active" ? "pill active" : "pill"} onClick={() => props.onFilterChange("Active")}>Active</button>
        <button className={props.filter === "Done" ? "pill active" : "pill"} onClick={() => props.onFilterChange("Done")}>Done</button>
    </div>
  )
}

export default FilterBar