import NoticeForm from "../../components/Noticeform";
//import NoticeForm from "@/components/Noticeform";
export default function NewNotice() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        Add Notice
      </h1>

      <NoticeForm />
    </div>
  );
}