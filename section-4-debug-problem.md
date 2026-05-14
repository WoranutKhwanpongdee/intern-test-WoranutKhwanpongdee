# ส่วนที่ 4: Debugging & Code Review (10 คะแนน)

## ทักษะที่ประเมิน
การอ่านโค้ด, การหาจุดบกพร่องทาง Logic หรือ Security ที่อาจเกิดจากการให้ AI ช่วยเขียนโค้ด

## บริบทของโค้ด
โค้ดด้านล่างเป็น **Backend API Endpoint** (Node.js + Express) สำหรับ **อัปเดตสถานะ Task** ของระบบจัดการโครงการ (ตามธีมในข้อ 1-3)

- **Endpoint:** `PATCH /api/tasks/:id/status`
- **หน้าที่:** เปลี่ยนสถานะของ Task จาก `To Do` → `Done`
- **กฎสิทธิ์:**
  - `Admin` แก้ไขสถานะของ Task ใดก็ได้
  - `Employee` แก้ไขได้เฉพาะ Task ที่มอบหมายให้ตนเอง (assignedTo === userId)

โค้ดชุดนี้ "รันได้" และ "ทำงานในเคสปกติได้" แต่มี **บั๊กหรือช่องโหว่ซ่อนอยู่**

---

## โจทย์
1. ค้นหาให้เจอว่าจุดผิดพลาดของโค้ดอยู่ตรงไหน (ระบุ **เลขบรรทัด** และอธิบายปัญหา)
2. แก้ไขโค้ดให้สามารถทำงานได้อย่างถูกต้องและ **ปลอดภัย**
3. เขียนคอมเมนต์ (Comment) อธิบายสั้นๆ ถึงสาเหตุของปัญหาและเหตุผลในการแก้ไขของคุณ

> หมายเหตุ: คุณสามารถใช้ AI ช่วยวิเคราะห์ได้ แต่ต้องเข้าใจในสิ่งที่แก้เพื่อตอบในส่วนสัมภาษณ์ (Section 5)

---

## Source Code (ไฟล์: `routes/tasks.js`)

```javascript
const express = require('express');
const router = express.Router();
const db = require('../db');

// PATCH /api/tasks/:id/status
// Body: { newStatus: "Done", userId: 5, userRole: "employee" }
router.patch('/api/tasks/:id/status', async (req, res) => {
  const taskId = req.params.id;
  const { newStatus, userId, userRole } = req.body;

  try {
    // 1) ดึงข้อมูล task จาก DB
    const result = await db.query(
      `SELECT * FROM tasks WHERE id = ${taskId}`
    );
    const task = result.rows[0];

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // 2) ตรวจสอบสิทธิ์
    if (userRole == 'admin' || task.assigned_to == userId) {

      // 3) อัปเดตสถานะ
      await db.query(
        `UPDATE tasks SET status = '${newStatus}' WHERE id = ${taskId}`
      );

      return res.status(200).json({
        message: 'Status updated successfully',
        task: task,
        updatedBy: { id: userId, role: userRole, password: req.body.password }
      });
    } else {
      return res.status(403).json({ message: 'No permission to edit this task' });
    }
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
```

---

## สิ่งที่ต้องส่ง
1. ไฟล์ `routes/tasks.js` ที่แก้ไขแล้ว (commit ลง Repository ในโฟลเดอร์ `section-4/`)
2. ไฟล์ `section-4/BUGS.md` ที่อธิบายบั๊กแต่ละจุดและเหตุผลที่แก้
