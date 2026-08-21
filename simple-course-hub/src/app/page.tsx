export default function HomePage() {
  const siteName = "Student Course Hub";
  const description = "เว็บไซต์รวบรวมข้อมูลรายวิชาสำหรับนักศึกษา";

  return (
    <main className="page">
      <h1>{siteName}</h1>
      <p>{description}</p>
    </main>
  );
}
