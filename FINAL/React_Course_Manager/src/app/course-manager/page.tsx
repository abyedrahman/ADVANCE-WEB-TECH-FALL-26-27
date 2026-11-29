"use client";

import { useEffect, useState } from "react";

const initialCourses = [
  { id: 1, name: "Web Technologies", students: 40 },
  { id: 2, name: "Data Structures", students: 35 },
  { id: 3, name: "Machine Learning", students: 0 },
];

function Header() {
  return <h1 className="text-3xl font-bold">Course Manager ⚛️</h1>;
}

function CourseCard({
  name,
  students,
  onPlus,
  onMinus,
  onReset,
  onDelete,
}: {
  name: string;
  students: number;
  onPlus: () => void;
  onMinus: () => void;
  onReset: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="mt-4 rounded-xl border p-5">
      <h3 className="text-lg font-semibold">{name}</h3>
      <p>
        {students} students {students >= 40 && "🔥 Popular"}
      </p>

      <div className="mt-2 flex flex-wrap gap-2">
        <button onClick={onPlus} className="rounded-lg border px-3 py-1 text-sm">
          +1 student
        </button>
        <button
          onClick={onMinus}
          disabled={students === 0}
          className="rounded-lg border px-3 py-1 text-sm disabled:cursor-not-allowed disabled:opacity-40"
        >
          -1 student
        </button>
        <button onClick={onReset} className="rounded-lg border px-3 py-1 text-sm">
          Reset
        </button>
        <button
          onClick={onDelete}
          className="rounded-lg border px-3 py-1 text-sm text-red-500"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default function CourseManagerPage() {
  const [courses, setCourses] = useState(initialCourses);
  const [name, setName] = useState("");
  const [newStudents, setNewStudents] = useState(""); // NEW: notun course er student sonkhya
  const [show, setShow] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    document.title = `Courses: ${courses.length}`;
  }, [courses.length]);

  function handleAdd() {
    if (name.trim() === "") return;

    // NEW: lekha number ta ke thik number banano (vul/minus hole 0)
    const count = Math.max(0, Math.floor(Number(newStudents) || 0));

    const newCourse = { id: Date.now(), name: name.trim(), students: count };
    setCourses([...courses, newCourse]);
    setName("");
    setNewStudents("");
  }

  function increaseStudents(id: number) {
    setCourses(
      courses.map((c) => (c.id === id ? { ...c, students: c.students + 1 } : c))
    );
  }

  function decreaseStudents(id: number) {
    setCourses(
      courses.map((c) =>
        c.id === id ? { ...c, students: Math.max(0, c.students - 1) } : c
      )
    );
  }

  function resetStudents(id: number) {
    const original = initialCourses.find((c) => c.id === id);
    setCourses(
      courses.map((c) =>
        c.id === id ? { ...c, students: original ? original.students : 0 } : c
      )
    );
  }

  function resetAll() {
    setCourses(initialCourses);
    setName("");
    setNewStudents("");
    setSearch("");
  }

  function deleteCourse(id: number) {
    setCourses(courses.filter((c) => c.id !== id));
  }

  const visibleCourses = courses.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  // NEW: course wise count er jonno hishab
  const totalStudents = courses.reduce((sum, c) => sum + c.students, 0);
  const maxStudents = Math.max(...courses.map((c) => c.students), 1);

  return (
    <main className="p-10">
      <Header />
      <p className="mt-2">Total courses: {courses.length}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New course name"
          className="rounded-lg border px-3 py-2"
        />
        {/* NEW: student sonkhya input */}
        <input
          type="number"
          min="0"
          value={newStudents}
          onChange={(e) => setNewStudents(e.target.value)}
          placeholder="Students"
          className="w-28 rounded-lg border px-3 py-2"
        />
        <button onClick={handleAdd} className="rounded-lg border px-4 py-2">
          Add
        </button>
        <button
          onClick={() => setShow(!show)}
          className="rounded-lg border px-4 py-2"
        >
          {show ? "Hide" : "Show"}
        </button>
        <button
          onClick={resetAll}
          className="rounded-lg border px-4 py-2 text-red-500"
        >
          Reset All
        </button>
      </div>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search courses..."
        className="mt-3 w-full rounded-lg border px-3 py-2"
      />

      {show && (
        <div>
          {/* NEW: Course wise student count */}
          {courses.length > 0 && (
            <div className="mt-6 rounded-xl border p-5">
              <h2 className="text-lg font-semibold">Course wise student count</h2>
              <p className="mt-1 text-sm">Total students: {totalStudents}</p>

              <ul className="mt-3 space-y-3">
                {courses.map((c) => (
                  <li key={c.id}>
                    <div className="flex justify-between text-sm">
                      <span>{c.name}</span>
                      <span className="font-medium">{c.students}</span>
                    </div>
                    <div className="mt-1 h-2 rounded bg-muted">
                      <div
                        className="h-2 rounded bg-primary"
                        style={{ width: `${(c.students / maxStudents) * 100}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {courses.length === 0 && <p className="mt-4">No courses yet</p>}
          {courses.length > 0 && visibleCourses.length === 0 && (
            <p className="mt-4">No course matches your search</p>
          )}

          {visibleCourses.map((c) => (
            <CourseCard
              key={c.id}
              name={c.name}
              students={c.students}
              onPlus={() => increaseStudents(c.id)}
              onMinus={() => decreaseStudents(c.id)}
              onReset={() => resetStudents(c.id)}
              onDelete={() => deleteCourse(c.id)}
            />
          ))}
        </div>
      )}
    </main>
  );
}