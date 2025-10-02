import {useState} from "react";

interface SinhVien {
  hoTen: string;
  tuoi: number;
  lop: string;
}

const TheSinhVien = () => {
  const sinhVien: SinhVien = {
    hoTen: "Nguyen Van A",
    tuoi: 20,
    lop: "B24DCCC01",
  };

  const [first, setfirst] = useState(false);

  return (
    <div style={{width: 500, height: 80, border: "1px solid #ccc"}}>
      <div>Họ tên: {sinhVien.hoTen}</div>
      <button
        onClick={() => {
          setfirst(!first);
        }}
      >
        Xem thông tin
      </button>
      {first && (
        <div>
          <div>Lớp: {sinhVien.lop}</div>
          <div>Tuổi : {sinhVien.tuoi}</div>
        </div>
      )}
    </div>
  );
};

export default TheSinhVien;
