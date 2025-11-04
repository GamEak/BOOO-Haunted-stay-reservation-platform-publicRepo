import { DestinationDetail } from "../components/DestinationDatail/DestinationDetail";
import { BookingForm } from "../components/DestinationDatail/BookingForm";
import { DestinationImages } from "../components/DestinationDatail/DestinationImages";

export function DestinationDetails() {
  return (
    <div>
      {/* Section1 */}
      <DestinationImages /> {/* ยังไม่ได้ทำปุ่มสำหรับกดเลือกรูป ! */}

      {/* Section2 */}
      <div className="flex flex-col justify-between lg:flex-row">
        <BookingForm /> {/* แก้ Logic จองห้องพักต่อ สามารถลบจน.ห้องได้ ทั้งที่คนเกินกว่าที่ห้องกำหนดให้เข้าพัก ! */}
        <DestinationDetail />
      </div>

      {/* Section3 */}
      {/* <div className="lg:my-[ุ6rem] lg:mx-[10rem]"></div>
      <hr />
      <p className="m-[3rem] font-bold lg:mx-[10rem]">© 2025 BOOO!.com</p> */}
    </div>
  );
}
