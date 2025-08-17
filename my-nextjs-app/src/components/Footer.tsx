export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white p-4 text-center mt-10">
      &copy; {new Date().getFullYear()} My Blog. All rights reserved.
    </footer>
  );
}