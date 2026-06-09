import { useState } from "react";
import { useRouter } from "next/router";

export default function NoticeForm({
  initialData = {},
  isEdit = false,
}) {
  const router = useRouter();

  const [form, setForm] = useState({
    title: initialData.title || "",
    body: initialData.body || "",
    category: initialData.category || "General",
    priority: initialData.priority || "Normal",
    publishDate: initialData.publishDate
      ? initialData.publishDate.split("T")[0]
      : "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = isEdit
      ? `/api/notices/${initialData.id}`
      : "/api/notices";

    const method = isEdit ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      router.push("/");
    } else {
      alert("Something went wrong");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto space-y-4"
    >
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        className="w-full border p-2 rounded"
        required
      />

      <textarea
        name="body"
        placeholder="Body"
        value={form.body}
        onChange={handleChange}
        className="w-full border p-2 rounded"
        rows={5}
        required
      />

      <select
        name="category"
        value={form.category}
        onChange={handleChange}
        className="w-full border p-2 rounded"
      >
        <option>Exam</option>
        <option>Event</option>
        <option>General</option>
      </select>

      <select
        name="priority"
        value={form.priority}
        onChange={handleChange}
        className="w-full border p-2 rounded"
      >
        <option>Normal</option>
        <option>Urgent</option>
      </select>

      <input
        type="date"
        name="publishDate"
        value={form.publishDate}
        onChange={handleChange}
        className="w-full border p-2 rounded"
        required
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        {isEdit ? "Update Notice" : "Create Notice"}
      </button>
    </form>
  );
}