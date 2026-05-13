// src/components/MyButton.tsx
//const router = useRouter();

const handleTasking = () => {
  // ... บันทึกข้อมูลลง Prisma ...
  alert("บันทึกข้อมูลสำเร็จ!");
  router.push("/Tasking"); 
};

const MyButton = () => {
  return <button>คลิกที่นี่ !</button>;
};
export default MyButton;