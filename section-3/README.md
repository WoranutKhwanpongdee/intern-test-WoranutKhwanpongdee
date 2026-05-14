
## 🌐 [ทดลองใช้งานจริง (Demo บน Netlify)](https://intern-test-woranutkpd.netlify.app/)

# 📝 Simple Task Tracker

แอปพลิเคชัน Single Page Application (SPA) สำหรับจัดการและติดตามงาน (Task Tracking) ด้วย Vanilla JavaScript พร้อมระบบ Role-based Routing ระหว่าง Admin และ Employee

## ✨ ฟีเจอร์หลัก (Features)
- **🔐 ระบบ Login และ Role-based Routing:** แบ่งสิทธิ์การใช้งานระหว่างผู้ดูแลระบบ (Admin) และพนักงาน (Employee) พร้อมจำลองความหน่วง (Async Login Delay)
- **แผงควบคุม (Dashboards):**
  - **Admin:** สามารถมอบหมายงาน ตรวจสอบสถานะ และดูภาพรวมทั้งหมดได้
  - **Employee:** สามารถดูงานที่ได้รับมอบหมายและอัปเดตสถานะงาน (เช่น ทำเสร็จแล้ว)
- **💾 State Management:** ใช้ `localStorage` ในการบันทึกข้อมูล (Mock Data) ทำให้ข้อมูลไม่หายเมื่อรีเฟรชหน้าจอ
- **🎨 Modern UI/UX:** รีดีไซน์ด้วยสไตล์ Premium SaaS ดีไซน์ทันสมัย อนิเมชั่นนุ่มนวล และการออกแบบที่ตอบสนองผู้ใช้

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)
- **HTML5:** โครงสร้างเว็บและใช้งาน `<template>` สำหรับ Component-based rendering
- **CSS3:** จัดรูปแบบสไตล์ Modern SaaS (Custom Variables, Keyframes, Flexbox/Grid)
- **Vanilla JavaScript (ES6+):** จัดการ DOM, Hash-based Routing และ Promise (Mock API)
- **npx serve:** สำหรับรัน Local Web Server

## 🚀 วิธีการติดตั้งและใช้งาน (How to run)

1. เปิด Terminal ในโฟลเดอร์หลักของโปรเจกต์ (หรือใน VS Code)

2. **วิธีที่ 1: รันผ่าน npx serve (เหมาะกับคนที่ไม่อยากติดตั้งอะไรเพิ่ม)**
  - เปิด Terminal ที่โฟลเดอร์ section-3
  - รันคำสั่งนี้:
    ```bash
    npx serve src
    ```
  - Terminal จะแสดง URL (เช่น http://localhost:3000 หรือ http://localhost:5000)
  - เปิดเบราว์เซอร์ไปที่ URL ดังกล่าว จะเห็นหน้า Login ของระบบทันที

3. **วิธีที่ 2: รันผ่าน npm run start (เหมาะกับคนที่ติดตั้ง Node.js และ npm แล้ว)**
  - ตรวจสอบว่ามีไฟล์ package.json และติดตั้ง dependencies แล้ว (ถ้ายัง ให้รัน `npm install` ก่อน)
  - เปิด Terminal ที่โฟลเดอร์ section-3
  - รันคำสั่งนี้:
    ```bash
    npm run start
    ```
  - ระบบจะเปิดเซิร์ฟเวอร์ที่โฟลเดอร์ `src` ให้อัตโนมัติ (เหมือนกับ npx serve src)
  - Terminal จะแสดง URL (เช่น http://localhost:3000 หรือ http://localhost:5000)
  - เปิดเบราว์เซอร์ไปที่ URL ดังกล่าว จะเห็นหน้า Login ของระบบทันที

> **หมายเหตุ:**
> - ถ้าเปิดไฟล์ index.html ตรง ๆ (file://) บางฟีเจอร์จะไม่ทำงาน เช่น fetch ข้อมูล mock หรือ localStorage
> - แนะนำให้ใช้วิธีรันผ่าน Local Server เท่านั้น

### 🔑 ข้อมูลสำหรับทดสอบเข้าสู่ระบบ (Mock Users)
- **Admin (ผู้ดูแลระบบ):**
  - **Username:** `admin1`
  - **Password:** `adminpass`
- **Employee (พนักงาน):**
  - **Username:** `emp1`
  - **Password:** `emppass`

## 📁 โครงสร้างโปรเจกต์
```text
section-3/
├── src/
│   ├── index.html   # โครงสร้างหลักและ Templates
│   ├── app.js       # ลอจิกการทำงาน, Routing, Mock API
│   └── styles.css   # สไตล์พรีเมียม UI/UX
└── README.md        # ไฟล์ข้อมูลโปรเจกต์นี้
```