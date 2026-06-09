import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import NoticeForm from "../../components/Noticeform";

export default function EditNotice() {
  const router = useRouter();
  const { id } = router.query;

  const [notice, setNotice] = useState(null);

  useEffect(() => {
    if (!id) return;

    const fetchNotice = async () => {
      const res = await fetch(`/api/notices/${id}`);
      const data = await res.json();
      setNotice(data);
    };

    fetchNotice();
  }, [id]);

  if (!notice) {
    return <p className="p-6">Loading...</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        Edit Notice
      </h1>

      <NoticeForm
        initialData={notice}
        isEdit={true}
      />
    </div>
  );
}