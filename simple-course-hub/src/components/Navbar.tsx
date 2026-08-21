import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <ul className="navList">
        <li>
          <Link href="/">หน้าแรก</Link>
        </li>
        <li>
          <Link href="/courses">รายวิชา</Link>
        </li>
        <li>
          <Link href="/about">เกี่ยวกับ</Link>
        </li>
      </ul>
    </nav>
  );
}
