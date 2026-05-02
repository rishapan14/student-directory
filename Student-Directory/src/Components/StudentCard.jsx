function StudentCard({ student, selected, onSelect }) {

  return (
    <div className={`card ${selected ? "selected" : ""}`}>

      {
        student.isActive ? (
          <span className="badge active">
            ✅ Enrolled
          </span>
        ) : (
          <span className="badge inactive">
            🎓 Alumni
          </span>
        )
      }

      <h2>{student.name}</h2>

      <p>
        <strong>Age:</strong> {student.age}
      </p>

      <p>
        <strong>Course:</strong> {student.course}
      </p>

      <p>
        <strong>Student ID:</strong> #{student.id}
      </p>

      <button onClick={() => onSelect(student.id)}>
        Select
      </button>

      {
        selected && (
          <p className="selected-text">
            The student has been selected
          </p>
        )
      }

    </div>
  );
}

export default StudentCard;