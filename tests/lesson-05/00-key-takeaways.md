# Key Takeways - Lesson 5: DOM terminology Playwright basics
# 1. DOM (Document Object Model)
Example: 
```bash
<option value = "usa">United States</option>
```
- `<option`: thẻ/tag mở
- `value`: thuộc tính
- `"usa"`: giá trị của thuộc tính
- `United States`: Text
- `</option>`: thẻ đóng
#### Thẻ tự đóng
```bash
<img src="image.jpg" alt="Image description"/>
```
```bash
<br />
```
```bash
<hr />
```
## Các thẻ tiêu chuẩn thường gặp:
- Thẻ cấu trúc khung trang
    - `<html>`: Thẻ gốc của trang
    - `<head>`: chưa metadata: tiêu đề website, hiển thị Google
    - `<body>`: nội dung của cả website hiển thị
- Thẻ bố cục & ngữ nghĩa:
    - `<div>`: khối/container chung
    - `<header>, <footer>, <nav>, <section>`: thẻ ngữ nghĩa
- Thẻ nội dung:
    - `<h1>` đến `<h6>`: tiêu đề
    - `<paragraph>`: Đoạn văn
    - `<ul>`, `<ol>`, `<li>`: Danh sách
- Thẻ tương tác & Media:
    - `<a>`: Liên kết
    - `<img>`: Hình ảnh
- Thẻ Form (Quan trọng cho Testing):
    - `<form>`: Biểu mẫu
    - `<input>`: Ô nhập liệu (text, password, checkbox, radio,etc..)
    - `<button>`: Bút bấm
    - `<select>` và `<option>`: Dropdown
    - `<textarea>`: Vùng văn bản nhiều dòng
---
# 2. Selector
Selector là công cụ giúp tìm các phần tử trên tràn web để tương tác (Input, Fill, Click...)
## 2.1 XPath
- Dùng được trong hầu hết các trường hợp
- Đa dạng, có khả năng tìm các phần tử khó
- Hơi dài
- Example:
```bash
//button[normalize-space() = 'Add to cart']
```
---
- XPath = XML Path
- Có 2 loại:
    - Tuyệt đối: đi dọc theo cây DOM
        - Bắt đầu bởi 1 /
    - Tương đối: tìm dựa vào đặc tính
        - bắt đầu bởi 2 //
        - `//tenthe[@thuoctinh="giatri"]`
- Nên dùng XPath tương đối
---
### 2.1.1 XPath tuyệt đối
- Bắt đầu từ root, dùng dấu /
- `/html/body/div/input`
- Đặc điểm: 
    - bắt đầu bằng /
    - phải viết đầy đủ đường dẫn từ root 
    - dễ bị lỗi khi cấu trúc HTML thay đổi
    - ít linh hoạt
---
### 2.2.2 XPath tương đối
- Bắt đầu từ bất kỳ đâu trong DOM, dùng //
- `//input[@id='user']`
- Đặc điểm:
    - bắt đầu bằng //
    - tìm elemente ở bất kỳ vị trí nào
    - linh hoạt, ít bị ảnh hưởng khi HTML thay đổi
    - Nên dùng trong thực tế
#### Mẹo: Luôn kết hợp với attributes như `@id`, `@class`, `@name` để XPath chính xác hơn!
## 2.2 CSS selector
- Ngắn gọn, performance cao
- Dùng cho các trường hợp dễ tìm
- Không linh hoạt bằng XPath
- Example:
```bash
.add-to-cart
```
### 2.3 Playwright selector
- Chỉ dùng riêng cho playwright
- Cú pháp ngắn gọn, không phụ thuộc vào cấu trúc DOM
- Hướng tới "giống người dùng đang nhìn thấy gì"
- Example:
```bash
page.getByText("Add to cart");
```
### Khi nào thì dùng gì?
Playwright selector > CSS selector > XPath
---
# Playwright basic syntax
- test: đơn vị cơ bản để khai báo một test
```bash
import { test } from '@playwright/test';
test ('<tên test>', async ({page})) => {
    //code của test
});
```
- step: đơn vị nhỏ hơn test, để khai báo từng step của testcase
```bash
await test.step ('Tên step', async () => {
    //code here
});
```
### Lưu ý: 
step nên được map 1-1 với test case để dễ dàng maintain
- Navigate
```bash
await
page.goto ('hthttps://pw-practice.playwrightvn.com/');
```
- Locate: sử dụng page.locator("`<selector>`") để chọn phần tử trên trang
```bash
page.locator(“//input[@id=’email’]”)
```
- Click
```bash
Single click
await page.locator("//button").click();
Double click
await page.locator("//button").dblclick();

Click chuột phải
page.locator("//button").click({
button: 'right'
})
Click chuột kèm bấm phím khác
page.locator("").click({
modifiers: ['Shift'],
})
```
- Input
    - Fill: giống việc paste content vào một ô input
    ```bash
    page.locator("//input").fill('Playwright Viet Nam');
    ```
    - pressSequentially: giống việc gõ từng chữ cái vào ô input
    ```bash
    page.locator("//input").pressSequentially('Playwright Viet Nam', {delay: 100,
    });
    ```
- Radio/ Checkbox
    - Lấy giá trị hiện tại đang là check hay không:
    ```bash
    const isChecked = page.locator("//input").isChecked();
    ```
    - Check/Uncheck
    ```bash
    page.locator("//input").check();
    page.locator("//input").setChecked(false);
    ```
    - Select
    ```bash
    await page.locator('//select[@id=”country”]').selectOption({ label:'USA' })
    ```
    - Upload file
    ```bash
    await page.locator("//input[@id='profile']").setInputFiles("<file-path>");
    ```


