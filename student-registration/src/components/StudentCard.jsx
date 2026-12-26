import "./StudentCard.css";

function StudentCard({ student, onDelete }) {
  return (
    <div className="student-card">
      <div className="student-avatar">🎓</div>

      <h3>{student.name}</h3>

      <p>{student.email}</p>
      <p>{student.phone}</p>
      <p>Course: {student.course}</p>
      <p>Gender: {student.gender}</p>

      <button onClick={onDelete}>Delete Student</button>
    </div>
  );
}

export default StudentCard;
