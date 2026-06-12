# Selector Advanced
## 1. DOM: Relation
- `Self`: node hiện tại
- `parent`: cha (là node phía trên trực tiếp của node hiện tại)
- `children`: con (là node phía dưới trực tiếp của nodde hiện tại)
- `ancestor`: tổ tiên 
    - là các node:
        - (1) cha
        - (2) cha của (1)
        - (3) cha của (2)
- `descendant`: hậu duệ (là các node con, cháu, chắt)
- `sibling`: anh em (là những phần tử cùng cấp và cùng cha)
- `following` theo sau (gồm các node ở phía bên tay phải của node hiện tại)
```bash
Note: không lấy những thằng con của node hiện tại
```
- `preceding`: phía trước (gồm các node ở phía bên tay trái của node hiện tại, trừ các node ancestor)
- `following - sibling`: anh em phía sau (following + sibling)
- `preceding - sibling`: anh em phía trước (preceding + sibling)
---
## XPath - Advanced methods
- XPath axes methods (phương thức trục XPath) là các phương pháp để điều hướng và chọn các node trong cây DOM
XML/HTML dựa trên mối quan hệ giữa các node với nhau.
- Công dụng: tìm kiếm elements dựa trên vị trí tương đối (parent, child, sibling, ancestor,...)
```bash
Wildcard: *
Nghĩa là khớp tất cả
```
VD:
- //div -> khớp thẻ div
- //* -> khớp tất cả các loại thẻ
```bash
<form id="test-form" action="/submit" method="post">
    <div class="form-group">
        <label for="testName">Test Case Name:</label>
        <input type="text" id="testName" name="testName" placeholder="Enter test name">
    </div>
    <div class="form-group">
        <label for="testType">Testing Type:</label>
        <select id="testType" name="testType">
            <option value="blackbox">Black Box Testing</option>
            <option value="whitebox">White Box Testing</option>
            <option value="integration">Integration Testing</option>
            <option value="regression">Regression Testing</option>
        </select>
    </div>
    <div class="form-group">
        <label for="priority">Priority:</label>
        <input type="text" id="priority" name="priority">
    </div>
    <button type="submit" class="btn-submit">Create Test Case</button>
    <button type="reset" class="btn-reset">Reset Form</button>
</form>
```
### child - con trực tiếp
- VD: Tìm tất cả các button con trực tiếp của form
```bash
//form[@id="test-form"]/child::button
```
### descendant - Tất cả con cháu
VD: Tìm tất cả input bên trong form (mọi cấp)
```bash
//form[@id='test-form']/descendant::input
```
### parent - Tìm cha
VD: Tìm form cha của button "Create Test Case"
```bash
//button[text()='Create Test Case']/paren::form
```
### ancestor - Tìm tổ tiên
VD: Từ button "Edit" trong table, tìm table tổ tiên
```bash
//button[@class='btn-edit']/ancestor::table
```
# XPath: axes
## Chứa thuộc tính: @attribute
- Sử dụng @ để truy cập thuộc tính của element.
- VD:
`//tagname[@attribute='value']  `
## AND và OR operators
### AND - Tất cả điều kiện phải đúng
`//element[@condition1 and @condition2]`
`
### OR - Một trong các điều kiện đúng
`//element[@condition1 or @condition2]`

### Kết hợp AND và OR
- Lấy text bên trong element
- text() lấy text node trực tiếp của element.
`//element[text()='exact text']`

## normalize-space(): Chuẩn hóa khoảng trắng
- Loại bỏ khoảng trắng thừa ở đầu, cuối và giữa text.

- `normalize-space(string)`

## contains(): Kiểm tra chứa chuỗi con
- Tìm element có chứa một phần text, không cần khớp chính
xác.

- `//element[contains(@attribute, 'substring')]`
- `//element[contains(text(), 'substring')]`