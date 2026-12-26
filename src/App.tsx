// App: ขอรายการจาก API แล้วแสดงผล
//

//
// CP2 เปลี่ยนเป็น useQuery
//   - ครอบแอปด้วย QueryClientProvider ใน main.tsx ก่อน
//   - ลบ useEffect และ state 3 ตัว ใช้ useQuery({ queryKey: ["items"], queryFn: getItems })
//
// CP3 ใส่ <AddForm /> เหนือบรรทัดสรุป แล้วเขียน mutation ใน AddForm.tsx และ EquipmentRow.tsx

import { getItems } from "./api";
import { EquipmentList } from "./components/EquipmentList";
import { listAvailable } from "./domain/borrowRules";
import { useQuery } from "@tanstack/react-query";
import { AddForm } from "./components/AddForm";



export default function App() {
  const { isPending, isError, data, error } = useQuery({
    queryKey: ['items'],
    queryFn: getItems
  });

  if (isPending) return <p>กำลังโหลดจ้า</p>;
  if (isError) return <p role="alert">{error.message}</p>;

  return (
    <main>
      <AddForm />
      <h1>ระบบยืม-คืนอุปกรณ์</h1>
      <p>มีอุปกรณ์ {data.length} รายการ ว่าง {listAvailable(data).length}</p>
      <EquipmentList items={data} />

    </main>
  );
}

