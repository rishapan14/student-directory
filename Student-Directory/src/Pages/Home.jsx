import StudentList from "../components/StudentList";

function Home({ students }) {
  return <StudentList students={students} />;
}

export default Home;