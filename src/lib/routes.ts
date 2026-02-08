// Route mapping based on PRDDDV.md requirements
export const routes = {
  // Onboarding flow
  onboard: '/onboard',
  vaoLaCoUuDai: '/vao-la-co-uu-dai',
  muaSamLaCoDiem: '/mua-sam-la-co-diem',
  dangNhapNhanh: '/dang-nhap-nhanh',
  dangKyNhanh: '/dang-ky-nhanh',
  
  // Main pages
  landingPage: '/landing-page',
  gioHang: '/gio-hang',
  uuDai: '/uu-dai',
  taiKhoan: '/tai-khoan',
  
  // Gift pages
  quaTichLuy: '/qua-tich-luy',
  quaSapHetHan: '/qua-sap-het-han',
  quaTuDoiTac: '/qua-tu-doi-tac',
  
  // Account & Member pages
  thongTinThanhVien: '/thong-tin-thanh-vien',
  qrTichDiem: '/qr-tich-diem',
  lichSuDiemHomNay: '/lich-su-diem-hom-nay',
  lichSuDiem7Ngay: '/lich-su-diem-7-ngay',
  lichSuDiemThangNay: '/lich-su-diem-thang-nay',
  
  // Order & Payment
  datHang: '/dat-hang',
  chiTietVoucher: '/chi-tiet-voucher',
  chonPhuongThucThanhToan: '/chon-phuong-thuc-thanh-toan',
  thanhToanThanhCong: '/thanh-toan-thanh-cong',
  
  // Vision Board
  batDauSangTao: '/bat-dau-sang-tao',
  chonPhongCach: '/chon-phong-cach',
  themTrichDan: '/them-trich-dan',
  visionBoard: '/vision-board',
  
  // Tech IQ Challenge
  techIQChallenge: '/stitch-tech-iq-challenge-home',
  
  // Maintenance & Warranty
  datLichBaoDuong: '/dat-lich-bao-duong',
  datLichBaoHanh: '/dat-lich-bao-hanh',
  diaDiemGanBan: '/dia-diem-gan-ban',
  lichBaoDuongTheoKm: '/lich-bao-duong-theo-km',
  lichBaoDuongTheoThoiGian: '/lich-bao-duong-theo-thoi-gian',
  nhacNhoBaoDuong: '/nhac-nho-bao-duong',
  nhacNhoBaoHanh: '/nhac-nho-bao-hanh',
  tienDoBaoHanh: '/tien-do-bao-hanh',
  quyenLoiLoyalty: '/quyen-loi-loyalty',
  
  // Policies
  chinhSachBaoDuong: '/chinh-sach-bao-duong',
  chinhSachBaoHanh: '/chinh-sach-bao-hanh',
  chinhSachBaoMat: '/chinh-sach-bao-mat',
  chinhSachUuDaiThanhVien: '/chinh-sach-uu-dai-thanh-vien',
  chinhSachUuDaiThanhVienCanhBao: '/chinh-sach-uu-dai-thanh-vien-canh-bao',
  
  // Staff pages
  quanLyLichHenChoXacNhan: '/quan-ly-lich-hen-nv-cho-xac-nhan',
  quanLyLichHenDaXacNhan: '/quan-ly-lich-hen-nv-da-xac-nhan',
  quanLyLichHenDangXuLi: '/quan-ly-lich-hen-nv-dang-xu-li',
  chiTietCapNhatLichHen: '/chi-tiet-and-cap-nhat-lich-hen',
  
  // Other
  sanPhamCuaToi: '/san-pham-cua-toi',
  timUuDai: '/tim-uu-dai',
  voucherPlatinum: '/voucher-platinum',
  buttonBaoDuong: '/button-bao-duong',
};

// Navigation helper function
export function navigateTo(route: string) {
  if (typeof window !== 'undefined') {
    window.location.href = route;
  }
}
