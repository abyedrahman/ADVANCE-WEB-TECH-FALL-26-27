import Link from "next/link";
import { initialCourses, MAX_SEATS, type Course } from "../data";

function CourseRow({ course, serial }: { course: Course; serial: number }) {
  const left = MAX_SEATS - course.enrolled;
  return (
    <div className="card">
      <h2>
        {serial}.{" "}
        <Link href={`/registration/courses/${course.code.replace(" ", "-")}`}>{course.code}</Link>
        {" "}- {course.name}
      </h2>
      <p>Credits: {course.credits}</p>
      <p>Prerequisite: {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</p>
      <p>
        Seats: {course.enrolled} / {MAX_SEATS}{" "}
        {left <= 0 ? <span className="red">FULL</span> : <span>({left} seats left)</span>}
      </p>
    </div>
  );
}

export default function CoursesPage() {
  return (
    <div>
      <h1>Offered Courses</h1>
      {initialCourses.map((c, i) => (
        <CourseRow key={c.code} course={c} serial={i + 1} />
      ))}
    </div>
  );
}