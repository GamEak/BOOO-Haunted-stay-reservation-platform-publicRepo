// import { useState } from "react";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";

// export function BookingForm() {
//   const [checkIn, setCheckIn] = useState(null);
//   const [checkOut, setCheckOut] = useState(null);

//   return (
//     <div className="m-[5rem] w-[30%] flex flex-col gap-4 max-w-sm border-">
//       {/* Check-in */}
//       <div className="flex flex-col">
//         <label className="font-semibold mb-1">Check-in</label>
//         <DatePicker
//           selected={checkIn}
//           onChange={(date) => setCheckIn(date)}
//           selectsStart
//           startDate={checkIn}
//           endDate={checkOut}
//           placeholderText="Select check-in date"
//           className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//         />
//       </div>

//       {/* Check-out */}
//       <div className="flex flex-col">
//         <label className="font-semibold mb-1">Check-out</label>
//         <DatePicker
//           selected={checkOut}
//           onChange={(date) => setCheckOut(date)}
//           selectsEnd
//           startDate={checkIn}
//           endDate={checkOut}
//           minDate={checkIn}
//           placeholderText="Select check-out date"
//           className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//         />
//       </div>

//       {/* Button */}
//       <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
//         Book Now
//       </button>
//     </div>
//   );
// }

import { useState } from "react";
import TextField from "@mui/material/TextField";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { enUS } from "date-fns/locale";

export function BookingForm() {
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [roomCount, setRoomCount] = useState(1);
  const [guestCount, setGuestCount] = useState(1);

  const increaseGuest = () => {
    const newGuest = guestCount + 1;
    setGuestCount(newGuest);

    // 1 ห้อง ห้ามพักเกิน 2 คน
    const minRooms = Math.ceil(newGuest / 2);
    if (roomCount < minRooms) {
      setRoomCount(minRooms);
    }
  };

  const decreaseGuest = () => {
    if (guestCount > 1) {
      const newGuest = guestCount - 1;
      setGuestCount(newGuest);
    }
  };

  const increaseRoom = () => {
    setRoomCount(roomCount + 1);
  };
  const decreaseRoom = () => {
    if (roomCount > 1) {
      const newRoom = roomCount - 1;
      setRoomCount(newRoom);
    }
    const maxGuest = newRoom * 2;
    if (guestCount > maxGuest) {
      setGuestCount(maxGuest);
    }
  };

  return (
    <div className="mx-5 lg:m-[5rem] flex flex-col gap-5">
      <h2 className="text-[1.5rem] font-bold">Booking</h2>
      {/* เลือกวัน */}
      <h3>Stay Dates</h3>
      <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enUS}>
        <DatePicker
          label="Check-in"
          value={checkIn}
          onChange={(newValue) => setCheckIn(newValue)}
          format="dd/MM/yyyy"
          renderInput={(params) => <TextField {...params} />}
        />
        <DatePicker
          label="Check-out"
          value={checkOut}
          onChange={(newValue) => setCheckOut(newValue)}
          minDate={checkIn}
          format="dd/MM/yyyy"
          renderInput={(params) => <TextField {...params} />}
        />
      </LocalizationProvider>

      {/* เลือกจน.ห้อง */}
      <div className="flex justify-between">
        <h3>Room</h3>
        <div className="flex gap-5">
          <button onClick={decreaseRoom} disabled={roomCount === 1}>
            -
          </button>
          <span>{roomCount}</span>
          <button onClick={increaseRoom}>+</button>
        </div>
      </div>

      {/* เลือกจน.คน */}
      <div className="flex justify-between">
        <h3>Guest</h3>
        <div className="flex gap-5">
          <button onClick={decreaseGuest} disabled={guestCount === 1}>
            -
          </button>
          <span>{guestCount}</span>
          <button onClick={increaseGuest}>+</button>
        </div>
      </div>

      <p className="text-[0.60rem]">
        <b>Notice :</b> Each room can host up to 2 guests only.
      </p>

      <button className="my-2.5 p-2.5 text-white border-1 bg-black rounded-xl cursor-pointer">
        Book now !
      </button>
    </div>
  );
}
