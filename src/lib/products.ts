export type Product = {
  slug: string;
  name: string;
  category: "Chăm sóc da" | "Trang điểm" | "Thời trang";
  price: number;
  originalPrice?: number;
  image: string;
  imageAlt: string;
  label?: string;
  description: string;
  details: string[];
};

export const products: Product[] = [
  {
    slug: "serum-hoa-hong",
    name: "Tinh chất Hoa Hồng Dịu Da",
    category: "Chăm sóc da",
    price: 389000,
    originalPrice: 459000,
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Chai tinh chất dưỡng da trong ánh nắng dịu",
    label: "BÁN CHẠY",
    description:
      "Một lớp dưỡng ẩm nhẹ nhàng, đánh thức vẻ rạng rỡ tự nhiên của làn da mỗi sáng.",
    details: ["30 ml", "Phù hợp với mọi loại da", "Chiết xuất hoa hồng và B5"],
  },
  {
    slug: "kem-duong-am",
    name: "Kem Dưỡng Ẩm Mây Mềm",
    category: "Chăm sóc da",
    price: 429000,
    image:
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Hũ kem dưỡng da đặt trên nền sáng",
    label: "MỚI",
    description:
      "Kết cấu mềm mịn như mây, khóa ẩm vừa đủ để da luôn căng mướt và thoải mái.",
    details: ["50 g", "Dưỡng ẩm suốt ngày dài", "Không gây bết dính"],
  },
  {
    slug: "son-lip-balm",
    name: "Son Dưỡng Màu Cánh Hồng",
    category: "Trang điểm",
    price: 259000,
    originalPrice: 299000,
    image:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Thỏi son màu hồng trên nền màu kem",
    description:
      "Sắc hồng trong veo cùng độ ẩm mượt mà, cho đôi môi tươi tắn tự nhiên.",
    details: ["3.5 g", "Màu lên trong trẻo", "Dưỡng môi mềm mịn"],
  },
  {
    slug: "nuoc-hoa-nang-tho",
    name: "Nước Hoa Nắng Thơm",
    category: "Chăm sóc da",
    price: 690000,
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Chai nước hoa thanh lịch trên nền ấm",
    label: "ĐƯỢC YÊU THÍCH",
    description:
      "Hương hoa trắng và chút nắng ấm dịu dàng, lưu lại dấu ấn tinh tế suốt ngày.",
    details: ["30 ml", "Hương hoa cỏ nhẹ nhàng", "Lưu hương đến 6 giờ"],
  },
  {
    slug: "ao-so-mi-linen",
    name: "Áo Sơ Mi Linen Mộc",
    category: "Thời trang",
    price: 590000,
    image:
      "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Áo sơ mi linen màu sáng phong cách tối giản",
    description:
      "Phom dáng thoải mái, chất linen thoáng mát cho những ngày nắng nhẹ.",
    details: ["Linen pha cotton", "Size S / M / L", "Màu trắng ngà"],
  },
  {
    slug: "tui-vai-nang",
    name: "Túi Vải Đi Nắng",
    category: "Thời trang",
    price: 320000,
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Túi xách tối giản màu trung tính",
    description:
      "Chiếc túi gọn nhẹ dễ mang theo, đủ rộng cho những điều bạn cần mỗi ngày.",
    details: ["Vải canvas dày dặn", "Kích thước 35 × 30 cm", "Dùng hằng ngày"],
  },
  {
    slug: "kem-chong-nang",
    name: "Kem Chống Nắng Nắng Êm",
    category: "Chăm sóc da",
    price: 359000,
    image:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Sản phẩm chăm sóc da và kem chống nắng",
    label: "SPF 50+",
    description:
      "Lớp chống nắng mỏng nhẹ, nâng niu làn da trong mọi cuộc hẹn ngoài trời.",
    details: ["50 ml", "SPF 50+ PA++++", "Dễ tán, không vệt trắng"],
  },
  {
    slug: "khan-lua-mem",
    name: "Khăn Lụa Chạm Nắng",
    category: "Thời trang",
    price: 450000,
    image:
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Phụ kiện khăn lụa in họa tiết nhẹ nhàng",
    description:
      "Một điểm nhấn mềm mại, biến những bộ trang phục thường ngày thành thật riêng.",
    details: ["Lụa satin mềm", "Kích thước 70 × 70 cm", "Họa tiết độc quyền"],
  },
];

export const categories = ["Tất cả", "Chăm sóc da", "Trang điểm", "Thời trang"] as const;
export type CategoryFilter = (typeof categories)[number];

export function formatPrice(price: number) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(price);
}
