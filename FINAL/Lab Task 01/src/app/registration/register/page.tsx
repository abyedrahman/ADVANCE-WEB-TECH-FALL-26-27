"use client";

import { useState } from "react";
import { student, initialCourses, MAX_CREDITS, MAX_SEATS, type Course } from "../data";

type Message = { type: "green" | "red"; text: string };

function CourseRow({ course, serial, onTake }: { course: Course; serial: number; onTake: (course: Course) => void }) {
  const left = MAX_SEATS - course.enrolled;
  return (
    <div className="card">
      <h2>{serial}. {course.code} - {course.name}</h2>
      <p>Credits: {course.credits}</p>
      <p>Prerequisite: {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</p>
      <p>
        Seats: {course.enrolled} / {MAX_SEATS}{" "}
        {left <= 0 ? <span className="red">FULL</span> : <span>({left} seats left)</span>}
      </p>
      <button className="btn" onClick={() => onTake(course)}>Take</button>
    </div>
  );
}

function RegisteredList({ courses, total, onDrop }: { courses: Course[]; total: number; onDrop: (course: Course) => void }) {
  return (
    <div className="card">
      <h2>Registered Courses</h2>
      <p><b>Total credits: {total} / {MAX_CREDITS}</b></p>
      {courses.length === 0 ? (
        <p>No course registered yet.</p>
      ) : (
        courses.map((c) => (
          <div key={c.code} className="row">
            <span>{c.code} - {c.name} ({c.credits} cr)</span>
            <button className="btn drop" onClick={() => onDrop(c)}>Drop</button>
          </div>
        ))
      )}
    </div>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message | null>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function showError(text: string) {
    setMessage({ type: "red", text });
  }

  function handleTake(course: Course) {
    // Rule 1: No duplicate
    if (registered.some((c) => c.code === course.code)) {
      showError(`You have already taken ${course.code}.`);
      return;
    }
    // Rule 2: Prerequisite
    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      showError(`Cannot take ${course.code}. Prerequisite not completed: ${missing}.`);
      return;
    }
    // Rule 3: Seat limit
    if (course.enrolled >= MAX_SEATS) {
      showError(`${course.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`);
      return;
    }
    // Rule 4: Credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      showError(`Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`);
      return;
    }

    setRegistered([...registered, course]);
    setCourses(courses.map((c) => (c.code === course.code ? { ...c, enrolled: c.enrolled + 1 } : c)));
        setMessage({ type: "green", text: `${course.code} registered successfully.` });
  }

  function handleDrop(course: Course) {
    setRegistered(registered.filter((c) => c.code !== course.code));
    setCourses(courses.map((c) => (c.code === course.code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    setMessage({ type: "green", text: `${course.code} dropped.` });
  }

  return (
    <div>
      <h1>Register</h1>
      <div className="card">
        <p><b>Name:</b> {student.name}</p>
        <p><b>ID:</b> {student.id}</p>
        <p><b>Completed courses:</b> {student.completed.join(", ")}</p>
      </div>
      <div className="top">
        {message && <p className={`message ${message.type}`}>{message.text}</p>}
        <RegisteredList courses={registered} total={totalCredits} onDrop={handleDrop} />
      </div>
      {courses.map((c, i) => (
        <CourseRow key={c.code} course={c} serial={i + 1} onTake={handleTake} />
      ))}
    </div>
  );
}