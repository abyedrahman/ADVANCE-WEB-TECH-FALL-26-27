import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function HomePage() {
  return (
    <div>
      <h1>Welcome to AIUB Course Registration</h1>
      <div className="card">
        <p><b>Name:</b> {student.name}</p>
        <p><b>ID:</b> {student.id}</p>
        <p><b>Completed courses:</b> {student.completed.join(", ")}</p>
      </div>
      <h2>Registration rules</h2>
      <ol>
        <li>No duplicate: you cannot take the same course twice.</li>
        <li>Prerequisite: you must have completed every prerequisite.</li>
        <li>Seat limit: a course can have at most {MAX_SEATS} students.</li>
        <li>Credit limit: you can take at most {MAX_CREDITS} credits.</li>
      </ol>
      <Link href="/registration/register" className="btn">Start Registration</Link>
    </div>
  );
}