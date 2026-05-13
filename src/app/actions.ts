"use server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createTask(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const dueDate = formData.get("dueDate") as string;

  // บันทึกลงตาราง Task ตาม Schema ที่คุณออกแบบไว้
  await prisma.task.create({
    data: {
      title: title,
      description: description,
      status: 'pending', // ค่าเริ่มต้นตาม SQL ของคุณ
      dueDate: dueDate ? new Date(dueDate) : null,
      userId: 1, // อย่าลืมสร้าง User ID: 1 ในฐานข้อมูลก่อนนะครับ
    },
  });

  revalidatePath("/dashboard"); // สั่งให้หน้า Dashboard อัปเดตข้อมูล
}