import { createTask } from "@/app/actions";

export default function AddTask() {
  return (
    <form action={createTask} className="flex flex-col gap-2">
      <input name="title" type="text" placeholder="หัวข้อนัดหมาย" required className="text-black p-2" />
      <textarea name="description" placeholder="รายละเอียด" className="text-black p-2" />
      <input name="dueDate" type="datetime-local" className="text-black p-2" />
      <button type="submit" className="bg-blue-500 text-white p-2 rounded">
        บันทึกข้อมูล
      </button>
    </form>
  );
}