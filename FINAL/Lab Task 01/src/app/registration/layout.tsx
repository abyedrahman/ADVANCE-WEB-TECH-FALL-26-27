import Link from "next/link";

const css = `
.nav { display: flex; gap: 20px; flex-wrap: wrap; padding: 16px 24px; background: #1e3a8a; color: white; }
.page { width: 100%; max-width: 900px; margin: 0 auto; padding: 24px; }
.page h1 { font-size: 28px; font-weight: bold; margin-bottom: 16px; }
.page h2 { font-size: 18px; font-weight: bold; margin: 8px 0; }
.page a { color: #1d4ed8; text-decoration: underline; }
.page ol { list-style: decimal; padding-left: 24px; }
.card { border: 1px solid #ccc; border-radius: 8px; padding: 16px; margin-bottom: 12px; }
.row { display: flex; justify-content: space-between; align-items: center; padding: 3px 0; border-bottom: 1px solid #ddd; }
.page .btn { display: inline-block; margin-top: 8px; padding: 6px 16px; border-radius: 4px; background: #1d4ed8; color: white; cursor: pointer; }
.page a.btn { color: white; text-decoration: none; }
.page .drop { background: #dc2626; margin-top: 0; padding: 2px 12px; }
.green { color: #15803d; font-weight: bold; }
.red { color: #b91c1c; font-weight: bold; }
.top { position: sticky; top: 0; background: white; padding-top: 8px; }
.message { border: 2px solid; border-radius: 6px; padding: 12px; margin-bottom: 12px; }
`;

export default function RegistrationLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{css}</style>
      <nav className="nav">
        <Link href="/registration">Home</Link>
        <Link href="/registration/courses">Courses</Link>
        <Link href="/registration/courses/CSC-2106">Course Detail</Link>
        <Link href="/registration/register">Register</Link>
      </nav>
      <main className="page">{children}</main>
    </>
  );
}