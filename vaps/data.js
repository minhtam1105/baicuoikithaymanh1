// Chỉnh nội dung, ảnh và vị trí điểm tương tác tại đây.
// x, y là phần trăm chiều rộng / chiều cao ảnh gốc.
// Có thể thêm media: { type: "image" hoặc "video", src: "./assets/ten-file", alt: "Mô tả" }
// vào từng điểm để đính kèm ảnh hoặc video tư liệu đã được phép sử dụng.
window.VAPS_FLOORS = [
  {
    id: 1, title: "Siêu thị, giặt là và bếp", short: "Sinh hoạt và thực hành",
    image: "./assets/floor-1.webp", width: 1752, height: 897,
    alt: "Tầng một với siêu thị nhỏ, máy giặt, cầu thang và khu bếp",
    intro: "Từ cửa vào là siêu thị nhỏ; phía trong có khu giặt là và bếp. Những không gian này gắn với các hoạt động thường ngày.",
    points: [
      { title: "Siêu thị", x: 33, y: 68, text: "Các kệ hàng và quầy thanh toán tạo nên không gian để làm quen với hàng hóa và những thao tác mua bán." },
      { title: "Giặt là", x: 64, y: 48, text: "Khu vực giặt là có máy giặt và bàn gấp đồ, minh họa những công việc gần gũi với sinh hoạt tự lập." },
      { title: "Bếp", x: 85, y: 40, text: "Khu bếp gồm bàn chuẩn bị, bồn rửa và dụng cụ nấu ăn. Đây là không gian gắn với các hoạt động nhà bếp hằng ngày." }
    ]
  },
  {
    id: 2, title: "Nhà hàng Hạnh Phúc", short: "Ẩm thực và biểu diễn",
    image: "./assets/floor-2.webp", width: 1774, height: 887,
    alt: "Nhà hàng Hạnh Phúc với bàn ăn, đàn piano và sân khấu nhỏ",
    intro: "Nhà hàng mang phong cách cổ điển, có khu phục vụ khách và một góc biểu diễn âm nhạc.",
    points: [
      { title: "Khu phục vụ", x: 49, y: 68, text: "Trong cuộc phỏng vấn của nhóm, anh Trung chia sẻ về việc sắp xếp dụng cụ và bát đĩa ở vị trí nhất quán để hỗ trợ quá trình làm việc." },
      { title: "Đàn piano", x: 76, y: 58, text: "Bên cạnh công việc nhà hàng, âm nhạc cũng là một cách để thể hiện sở thích và năng lực. Anh Trung đã chia sẻ về phần biểu diễn piano của Thu Hà." },
      { title: "Sân khấu", x: 89, y: 52, text: "Góc biểu diễn có micro và loa, tạo thêm không gian cho hoạt động ca hát và giao lưu." }
    ]
  },
  {
    id: 3, title: "Nhà sách", short: "Sách và không gian đọc",
    image: "./assets/floor-3.webp", width: 1672, height: 941,
    alt: "Nhà sách nhỏ với các kệ sách, bàn trưng bày và quầy",
    intro: "Một không gian dành cho sách với các kệ, bàn trưng bày và quầy nhỏ.",
    points: [
      { title: "Kệ sách", x: 41, y: 51, text: "Sách được sắp xếp theo các kệ. Đồ họa minh họa một môi trường có thể tổ chức các vật dụng theo từng khu vực rõ ràng." },
      { title: "Bàn trưng bày", x: 51, y: 76, text: "Bàn ở giữa phòng tạo thêm chỗ để trưng bày và tiếp cận sách." },
      { title: "Quầy nhà sách", x: 82, y: 62, text: "Quầy nhỏ nằm bên cạnh khu sách, là một phần của không gian nhà sách." }
    ]
  },
  {
    id: 4, title: "Văn phòng", short: "Không gian làm việc",
    image: "./assets/floor-4.webp", width: 1672, height: 941,
    alt: "Văn phòng VAPs với nhiều bàn làm việc và laptop",
    intro: "Tầng bốn là văn phòng với nhiều bàn làm việc và máy tính xách tay.",
    points: [
      { title: "Bàn máy tính", x: 60, y: 62, text: "Các bàn và laptop được bố trí thành những vị trí làm việc riêng." },
      { title: "Khu tài liệu", x: 36, y: 52, text: "Tủ và kệ tài liệu giúp các vật dụng có vị trí riêng, thuận tiện cho việc tìm kiếm." }
    ]
  },
  {
    id: 5, title: "Studio chụp ảnh", short: "Không gian sáng tạo",
    image: "./assets/floor-5.webp", width: 1774, height: 887,
    alt: "Studio nhỏ có máy ảnh, chân máy, phông xanh và đèn chụp",
    intro: "Studio có thiết bị cơ bản của một không gian chụp ảnh nhỏ, tương tự cách bố trí chụp ảnh thẻ.",
    points: [
      { title: "Đèn chụp", x: 54, y: 58, text: "Đèn studio hỗ trợ điều chỉnh ánh sáng cho chủ thể được chụp." },
      { title: "Máy ảnh", x: 66, y: 63, text: "Máy ảnh và chân máy được bố trí đối diện khu chụp." },
      { title: "Phông xanh", x: 70, y: 44, text: "Phông nền riêng giúp tạo một khuôn hình đơn giản và dễ kiểm soát." }
    ]
  },
  {
    id: 6, title: "Homestay", short: "Không gian sinh hoạt",
    image: "./assets/floor-6.webp", width: 1774, height: 887,
    alt: "Homestay nhỏ gồm một giường, tủ đồ và khu nhà vệ sinh",
    intro: "Tầng trên cùng là một homestay nhỏ với giường ngủ và nhà vệ sinh riêng.",
    points: [
      { title: "Khu ngủ", x: 48, y: 65, text: "Giường, tủ đồ và bàn nhỏ tạo nên một không gian nghỉ ngơi giản dị." },
      { title: "Nhà vệ sinh", x: 82, y: 58, text: "Nhà vệ sinh riêng là một phần của không gian sinh hoạt hằng ngày." }
    ]
  }
];
