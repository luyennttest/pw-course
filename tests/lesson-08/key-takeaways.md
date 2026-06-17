# Playwright tests
## Test describe
- `Test suite`: tập hợp test cases
- Test suite giúp: nhóm các test lại cho dễ quản lý
- Test suite trong playwright
```bash
test test.describe('<tên suite>', async () => { 
    test('test1', async ({ page }) => {
        // code ...
    });

    test('test 2', async ({ page }) => {
        // code ...
    });
})
```
## Test hooks
- Các thời điểm chạy test - suite:
    - Trước khi chạy
    - Trong khi chạy
    - Sau khi chạy
- Playwright gọi các thời điểm này là `hooks`
- Các hooks:
    - `beforeAll`
    - `beforeEach`
    - `afterEach`
    - `afterAll`
## Playwright assertion
- Assertion trong lập trình nghĩa là "khẳng định" hoặc "xác nhận"
- Assertion là một câu lệnh để kiểm tra xem một điều gì đó có đúng như mong đợi hay không
- `Tại sao cần assertion?` ==> Không có assertion = không biết test có thành công hay thấy bại

| **Không có Assertion**     | **Có Assertion**                                   |
|----------------------------|----------------------------------------------------|
| Chỉ thực hiện hành động    | Kiểm tra kết quả có đúng không                     |
| `await page.click('button')` | `await expect(page.locator('button')).toBeVisible()` |
| "Tôi click nút"            | "Tôi kiểm tra xem nút có hiển thị không"           |
### Các  loại assertion
- `Generic Assertions` (từ thư viện expect)
    -  `expect (giá trị)  =(giá trị)`

VD:
- expect(value).toBe(expected);
- expect(array).toHaveLength(3);
- expect(string).toContain('text');
---
- `Web-first assertions (auto-waiting)`
    - expect (phần tử) có giá trị
- Dùng cho các elements trên web, tự động chờ đến khi điều kiện được thỏa mãn

VD:
- await expect(page.locator('button')).toBeVisible();
- await expect(page).toHaveTitle(/Homepage/);
---
### Web-first assertion phổ biến
**Element State**

`Kiểm tra visibility`
- await expect(locator).toBeVisible();

`Kiểm tra enabled/disabled`
- await expect(locator).toBeEnabled();
- await expect(locator).toBeDisabled();

`Kiểm tra checked (checkbox/radio)`
- await expect(locator).toBeChecked();

`Kiểm tra focus`
- await expect(locator).toBeFocused();

**Text & Content**

`Có chứa text`
- await expect(locator).toContainText('Hello');

`Text chính xác`
- await expect(locator).toHaveText('Welcome');

`Text khớp regex`
- await expect(locator).toHaveText(/welcome/i);

`Kiểm tra nhiều elements`
- wait expect(locator).toHaveText(['Item 1', 'Item 2']);

**Attributes & Properties**

`Kiểm tra attribute`
- await expect(locator).toHaveAttribute('href', '/about');

`Kiểm tra class`
- await expect(locator).toHaveClass('active');
- await expect(locator).toHaveClass(/btn-primary/);

`Kiểm tra value (input fields)`
- await expect(locator).toHaveValue('john@example.com');

`Kiểm tra count`
- await expect(locator).toHaveCount(5);

**Page Assertions**

`URL`
- await expect(page).toHaveURL('https://example.com/');
- await expect(page).toHaveURL(/.*checkout/);

`Title`
- await expect(page).toHaveTitle('My App');