# VAPs: Mô hình sáu tầng tương tác

Module độc lập, dùng HTML, CSS, JavaScript thuần. Không cần npm, API, backend hay mạng. Ảnh minh họa được lưu nội bộ dưới dạng WebP.

## Xem thử

Giải nén ZIP rồi mở `vaps/index.html` bằng Chrome, Edge hoặc Firefox. Nhấn **Tách các tầng** để mở mô hình, chọn tầng, nhấn các hotspot trên đồ họa.

## Đưa vào repository chung

1. Tạo thư mục `modules` trong thư mục chứa website xuất bản (ví dụ: thư mục gốc của website tĩnh, hoặc `public/modules` với Vite).
2. Chép **nguyên** thư mục `vaps` (bao gồm assets) vào đó.
3. Trong trang cha, tại phần “Khi cơ hội được trao”, dán:

```html
<iframe id="vaps-frame"
  src="./modules/vaps/index.html"
  title="Khám phá mô hình VAPs"
  loading="lazy"
  style="width:100%;height:960px;border:0;display:block;"
></iframe>
<script>
  const frame = document.getElementById('vaps-frame');
  window.addEventListener('message', (event) => {
    if (event.source !== frame.contentWindow || event.origin !== location.origin) return;
    const data = event.data;
    if (data?.type === 'vaps:resize' && Number.isFinite(data.height)) {
      frame.style.height = Math.min(3000, Math.max(300, data.height + 2)) + 'px';
    }
  });
</script>
```

Đoạn script giúp iframe tự đổi chiều cao theo thiết bị và trạng thái mô hình. Tự điều chỉnh đường dẫn src nếu cấu trúc repository khác ví dụ trên. Cơ chế này dành cho iframe trên cùng tên miền; nếu không có script trang cha, iframe vẫn hiển thị với chiều cao mặc định và có thể cuộn bên trong. Không chèn script iframe vào cùng một trang nhiều lần.

4. Commit thư mục và phần mã nhúng lên nhánh đang làm. Merge vào nhánh xuất bản sau khi nhóm xem thử. Netlify sẽ tự cập nhật nếu repo đã liên kết với Netlify và thiết lập deploy tự động. Với Netlify dùng build tool, hãy chắc chắn modules/vaps có mặt trong thư mục publish.

Không thay thế index.html gốc của cả nhóm. Không chỉnh repo chung khi chưa được các thành viên đồng ý.

## Chỉnh nội dung

- `data.js`: toàn bộ nội dung sáu tầng, đường dẫn ảnh, và các điểm tương tác.
- `styles.css`: bảng màu, bố cục, responsive, chuyển động.
- `app.js`: trạng thái mở/đóng, tầng đang xem, hotspot, số tầng đã khám phá.
- `assets/`: ảnh toàn cảnh, từng tầng, mascot.

Trong data.js, tọa độ x/y của mỗi hotspot lần lượt là phần trăm chiều rộng/chiều cao ảnh, tính từ góc trên bên trái. Nếu đổi ảnh, cập nhật width, height, alt và các tọa độ. Ảnh toàn cảnh có các đường cắt tầng trong biến cuts ở app.js; nếu thay ảnh toàn cảnh, chỉnh cuts theo vị trí các tầng.

Ví dụ chèn video phỏng vấn có quyền sử dụng vào một điểm:
```js
{
  title: "Khu phục vụ",
  x: 49,
  y: 68,
  text: "Nội dung trích từ phỏng vấn đã đối chiếu.",
  media: { type: "video", src: "./assets/phong-van-anh-trung.mp4" }
}
```
Với ảnh, dùng type: "image" và thêm alt mô tả. Video không tự phát. Không có video hoặc ảnh tư liệu phỏng vấn được nhúng sẵn.

## Lưu ý biên tập
Mô hình là minh họa 2.5D, không phải quét 3D hay bản vẽ kiến trúc chính thức. Các tầng được tái hiện bằng AI dựa trên ký ức của nhóm. Một số câu giới thiệu là mô tả minh họa, không phải lời trích dẫn nguyên văn. Nhóm cần kiểm tra lại nội dung, đặc biệt các chi tiết về cách vận hành thực tế và phỏng vấn, trước khi xuất bản.
