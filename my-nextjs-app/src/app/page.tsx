export default function Home() {
    return <p className="text-den">Go to /todos to view the todo app</p>;
}

// CÁCH 1: thay đoạn trên thành đoạn dưới

// import { redirect } from 'next/navigation';

// export default function Home() {
//   redirect('/todos');
// }

// CÁCH 2: thay đoạn đầu thành đoạn dưới

// 'use client';
// import { useEffect } from 'react';
// import { useRouter } from 'next/navigation';

// export default function Home() {
//   const router = useRouter();

//   useEffect(() => {
//     router.push('/todos');
//   }, [router]);

//   return <div>Đang chuyển hướng...</div>;
// }

// CÁCH 3: thay đoạn đầu thành đoạn dưới

// import Link from 'next/link';

// export default function Home() {
//   return (
//     <div className="p-8 text-center">
//       <h1 className="text-2xl font-bold mb-4">Chào mừng đến với Todo App</h1>
//       <Link
//         href="/todos"
//         className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600"
//       >
//         Vào Todo List
//       </Link>
//     </div>
//   );
// }
