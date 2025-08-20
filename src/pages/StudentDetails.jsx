import { useParams } from "react-router-dom";

const allStudents = [
  { id: 1, name: "Alice", course: "math" },
  { id: 2, name: "Bob", course: "science" },
  { id: 3, name: "Charlie", course: "math" },
  { id: 4, name: "David", course: "science" },
];

const StudentDetails = () => {
  const { id } = useParams();
  const student = allStudents.find((s) => s.id === Number(id));

  if (!student) {
    return <h3 style={{ textAlign: "center" }}>Student not found</h3>;
  }

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Student Details</h2>
      <p>ID: {student.id}</p>
      <p>Name: {student.name}</p>
      <p>Course: {student.course}</p>
    </div>
  );
};

export default StudentDetails;
