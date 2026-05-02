import { useState } from "react";
import StudentCard from "./StudentCard";

function StudentList({ students }) {

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedId, setSelectedId] = useState(null);

  let filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  if (filter === "active") {
    filteredStudents = filteredStudents.filter(
      (student) => student.isActive
    );
  }

  if (filter === "inactive") {
    filteredStudents = filteredStudents.filter(
      (student) => !student.isActive
    );
  }

  return (
    <div className="container">

      <h1>Student Directory</h1>

      <p className="count">
        Showing {filteredStudents.length} students
      </p>

      <div className="top-bar">

        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filter-buttons">

          <button
            className={filter === "all" ? "active-btn" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>

          <button
            className={filter === "active" ? "active-btn" : ""}
            onClick={() => setFilter("active")}
          >
            Enrolled
          </button>

          <button
            className={filter === "inactive" ? "active-btn" : ""}
            onClick={() => setFilter("inactive")}
          >
            Alumni
          </button>

        </div>

      </div>

      <div className="card-container">

        {
          filteredStudents.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              selected={selectedId === student.id}
              onSelect={setSelectedId}
            />
          ))
        }

      </div>

    </div>
  );
}

export default StudentList;