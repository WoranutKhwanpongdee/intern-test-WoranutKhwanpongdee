**Candidate:** Woranut Khwanpongdee  
**Repository:** intern-test-WoranutKhwanpongdee

---

## 🛠️ Tech Stack

*   **Framework: Next.js (React)**
    *   **เหตุผล:** Next.js มีระบบ File-based Routing ที่จัดการได้ง่าย และสามารถใช้ Middleware ในการทำ Route Guard (Role-based access) ได้อย่างมีประสิทธิภาพตั้งแต่ฝั่ง Server (หรือ Client-side ผ่าน Context) ซึ่งเหมาะสมอย่างยิ่งกับการทำระบบที่มีการแยกสิทธิ์ Admin/Employee นอกจากนี้ยังรองรับการขยายสเกลเป็น Full-stack ได้ครบจบเพียงตัวนี้ตัวเดียวค่ะ
*   **Styling: Tailwind CSS**
    *   **เหตุผล:** ช่วยให้การจัดรูปแบบ UI ทำได้รวดเร็ว โค้ดสะอาดตา และเป็นระเบียบ เหมาะกับการสร้างสไตล์แบบ Minimalist หรือ Modern UI มีความยืดหยุ่นสูงมากเมื่อต้องทำงานร่วมกับ Component ของ React ค่ะ

---

## 🗄️ Database Schema Design

ระบบนี้ใช้โครงสร้างฐานข้อมูลเบื้องต้นจำนวน 3 Tables เพื่อรองรับระบบ Role-based ดังนี้ค่ะ:

### 1. `Users` Table (เก็บข้อมูลผู้ใช้งานและสิทธิ์)
| Field | Type | Constraint | Description |
| :--- | :--- | :--- | :--- |
| `id` | INT | **PK** | รหัสประจำตัวผู้ใช้งาน |
| `username`| VARCHAR | | ชื่อผู้ใช้งาน |
| `role` | ENUM | | สิทธิ์การเข้าถึง (`'admin'`, `'employee'`) |

### 2. `Projects` Table (เก็บข้อมูลโครงการ)
| Field | Type | Constraint | Description |
| :--- | :--- | :--- | :--- |
| `id` | INT | **PK** | รหัสโครงการ |
| `name` | VARCHAR | | ชื่อโครงการ |
| `created_by`| INT | **FK** -> `Users.id`| อ้างอิงผู้สร้างโครงการ (Admin) |

### 3. `Tasks` Table (เก็บข้อมูลงานที่ต้องทำ)
| Field | Type | Constraint | Description |
| :--- | :--- | :--- | :--- |
| `id` | INT | **PK** | รหัสงาน |
| `project_id`| INT | **FK** -> `Projects.id`| อ้างอิงถึงโครงการที่งานนี้สังกัดอยู่ |
| `title` | VARCHAR | | ชื่องาน / รายละเอียด |
| `status` | ENUM | | สถานะของงาน (`'To Do'`, `'Done'`) |
| `assigned_to`| INT | **FK** -> `Users.id` | อ้างอิงพนักงานที่ได้รับมอบหมาย |
