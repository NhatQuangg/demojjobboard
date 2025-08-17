import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-gray-200 p-4">
      <ul className="flex gap-4">
        <li>
          <Link href="/" className="hover:underline">Home</Link>
        </li>
        <li>
          <Link href="/posts" className="hover:underline">Posts</Link>
        </li>
      </ul>
    </nav>
  );
}
