import { Suspense } from "react";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

type Props = { params: Promise<{ code: string }> };

export function generateStaticParams() {
  return initialCourses.map((c) => ({ code: c.code.replace(" ", "-") }));
}

async function CourseDetail({ params }: Props) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) notFound();

  const missing = course.prereq.find((p) => !student.completed.includes(p));
  const left = MAX_SEATS - course.enrolled;

  return (
    <div className="card">
      <h1>{course.code}: {course.name}</h1>
      <p>Credits: {course.credits}</p>
      <p>Prerequisite: {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</p>
      <p>Seats: {course.enrolled} / {MAX_SEATS} ({left <= 0 ? "FULL" : `${left} seats left`})</p>
      {missing ? (
        <p className="red">Not eligible: missing {missing}</p>
      ) : (
        <p className="green">Eligible</p>
      )}
    </div>
  );
}

export default function CourseDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <CourseDetail params={params} />
    </Suspense>
  );
}