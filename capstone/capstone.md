# Capstone Project — Real-world API

ภาษาไทยอยู่ด้านล่าง / Thai version below

---

## Brief (EN)
Build a production-ready API for a "Course Management" platform. The API should support:
- User accounts (students, instructors) with JWT auth and RBAC
- Courses (CRUD), Lessons, Enrollments
- Payments (simulate), access control for enrolled students
- Search, pagination, and sorting
- Background jobs (e.g., send enrollment emails) with BullMQ
- Caching for hot endpoints
- Observability: structured logging, metrics endpoint
- Database: PostgreSQL with Prisma (or TypeORM)
- Tests: unit and e2e for core flows
- Dockerized for local dev; CI config suggested

### Deliverables
- Source code with clear module structure
- `README` for running locally and tests
- SQL/Prisma migrations
- Postman/Thunder collection or `.http` files
- Minimal CI pipeline (lint + test)

### Suggested Entities
- User(id, email, passwordHash, role)
- Course(id, title, description, price, status)
- Lesson(id, courseId, title, content, order)
- Enrollment(id, userId, courseId, createdAt)
- Payment(id, userId, courseId, amount, status)

### Rubric (100)
- Architecture & Code Quality (20)
- AuthN/Z & Security (15)
- Data Modeling & Migrations (15)
- Features & Correctness (20)
- Reliability: Caching / Jobs / Error handling (10)
- Observability (10)
- Tests (10)

---

## คำสั่งโครงงาน (TH)
พัฒนา API สำหรับแพลตฟอร์ม "Course Management" ที่พร้อมใช้งานจริง โดยมี:
- บัญชีผู้ใช้ (นักเรียน/ผู้สอน) พร้อม JWT และ RBAC
- คอร์ส (CRUD), บทเรียน, การลงทะเบียนเรียน
- การชำระเงิน (จำลอง), จำกัดสิทธิ์เฉพาะผู้เรียนที่ลงทะเบียน
- การค้นหา, การแบ่งหน้า, การจัดเรียง
- งานเบื้องหลังด้วย BullMQ (เช่น ส่งอีเมลยืนยัน)
- Caching สำหรับ endpoint ที่ถูกเรียกบ่อย
- Observability: logging แบบ structured และ metrics endpoint
- ฐานข้อมูล PostgreSQL ด้วย Prisma (หรือ TypeORM)
- การทดสอบทั้ง unit และ e2e
- ใช้ Docker สำหรับ dev และมี CI ขั้นต้น

### สิ่งที่ต้องส่ง
- ซอร์สโค้ดที่แบ่ง module ชัดเจน
- `README` อธิบายการรันและการทดสอบ
- ไฟล์ migration ของฐานข้อมูล
- คอลเลกชัน Postman/Thunder หรือไฟล์ `.http`
- ไฟล์ CI ที่รัน lint และ test

### แบบจำลองข้อมูลที่แนะนำ
- User(id, email, passwordHash, role)
- Course(id, title, description, price, status)
- Lesson(id, courseId, title, content, order)
- Enrollment(id, userId, courseId, createdAt)
- Payment(id, userId, courseId, amount, status)

### เกณฑ์ให้คะแนน (100)
- สถาปัตยกรรมและคุณภาพโค้ด (20)
- การยืนยันตัวตน/กำหนดสิทธิ์และความปลอดภัย (15)
- ออกแบบข้อมูลและ migration (15)
- ฟีเจอร์และความถูกต้อง (20)
- ความน่าเชื่อถือ: Caching/Jobs/การจัดการข้อผิดพลาด (10)
- Observability (10)
- การทดสอบ (10)
