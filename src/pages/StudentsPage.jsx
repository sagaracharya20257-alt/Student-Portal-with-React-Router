import { Link, useSearchParams } from "react-router-dom";

const allStudents = [
  { id: 1, name: "Alice", course: "math" },
  { id: 2, name: "Bob", course: "science" },
  { id: 3, name: "Charlie", course: "math" },
  { id: 4, name: "David", course: "science" },
];

const StudentsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const courseFilter = searchParams.get("course");

  const students = courseFilter
    ? allStudents.filter((s) => s.course === courseFilter)
    : allStudents;

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Students List</h2>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setSearchParams({ course: "math" })}>
          Math Students
        </button>
        <button onClick={() => setSearchParams({ course: "science" })}>
          Science Students
        </button>
        <button onClick={() => setSearchParams({})}>All</button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {students.map((student) => (
          <li key={student.id} style={{ margin: "10px" }}>
            <Link to={`/dashboard/students/${student.id}`}>
              {student.name} ({student.course})
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentsPage;
