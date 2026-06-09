import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [notices, setNotices] = useState([]);

  const fetchNotices = async () => {
    const res = await fetch("/api/notices");
    const data = await res.json();
    setNotices(data);
  };

  const deleteNotice = async (id) => {
    const confirmDelete = confirm(
      "Are you sure you want to delete this notice?"
    );

    if (!confirmDelete) return;

    await fetch(`/api/notices/${id}`, {
      method: "DELETE",
    });

    fetchNotices();
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">
          Notice Board
        </h1>

        <Link
          href="/notice/new"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Notice
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {notices.map((notice) => (
          <div
            key={notice.id}
            className="border rounded p-4 shadow"
          >
            {notice.priority === "Urgent" && (
              <span className="bg-red-500 text-white px-2 py-1 rounded text-sm">
                Urgent
              </span>
            )}

            <h2 className="text-xl font-semibold mt-2">
              {notice.title}
            </h2>

            <p className="mt-2">{notice.body}</p>

            <p className="text-sm mt-2">
              {notice.category}
            </p>

            <div className="flex gap-2 mt-4">
              <Link
                href={`/notice/${notice.id}`}
                className="bg-yellow-500 text-white px-3 py-1 rounded"
              >
                Edit
              </Link>

              <button
                onClick={() => deleteNotice(notice.id)}
                className="bg-red-600 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}