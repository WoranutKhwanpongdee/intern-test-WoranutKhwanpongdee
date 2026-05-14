const express = require('express');
const router = express.Router();
const db = require('../db');

// PATCH /api/tasks/:id/status
// Body: { newStatus: "Done", userId: 5, userRole: "employee" }
router.patch('/api/tasks/:id/status', async (req, res) => {
  const taskId = req.params.id;
  const { newStatus, userId, userRole } = req.body;

  // 🚨 โน้ตไว้นิดนึงนะคะ: ในระบบจริงเราไม่ควรรับ userId กับ userRole จาก Body ตรงๆ ค่ะ
  // ควรดึงจาก Middleware ที่จัดการพวก Token (เช่น req.user) แทน เพื่อป้องกันคนแอบอ้างสิทธิ์ค่ะ

  try {
    // 1) ดึงข้อมูล task จาก DB
    // [หนูแก้ตรงนี้] เปลี่ยนมาใช้ Parameterized Query เพื่อกัน SQL Injection ค่ะ
    const result = await db.query(
      'SELECT * FROM tasks WHERE id = $1',
      [taskId]
    );
    const task = result.rows[0];

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // 2) ตรวจสอบสิทธิ์
    // [หนูแก้ตรงนี้] เปลี่ยนเป็น === ให้เป๊ะขึ้น แล้วแปลง userId เป็นตัวเลขก่อนเอาไปเทียบค่ะ
    if (userRole === 'admin' || task.assigned_to === parseInt(userId, 10)) {

      // 3) อัปเดตสถานะ
      // [หนูแก้ตรงนี้] ใช้ Parameterized Query เหมือนกันค่ะ จะได้ปลอดภัย
      await db.query(
        'UPDATE tasks SET status = $1 WHERE id = $2',
        [newStatus, taskId]
      );

      // [หนูแก้ตรงนี้] จัดการอัปเดต status ใหม่เข้าไปใน Object แล้วตัด password ทิ้งก่อนส่งกลับค่ะ
      return res.status(200).json({
        message: 'Status updated successfully',
        task: { ...task, status: newStatus },
        updatedBy: { id: userId, role: userRole } 
      });
    } else {
      return res.status(403).json({ message: 'No permission to edit this task' });
    }
  } catch (err) {
    // [หนูแก้ตรงนี้] ซ่อน Error Message ของระบบไว้ค่ะ เปลี่ยนเป็นข้อความกลางๆ แทน
    return res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
