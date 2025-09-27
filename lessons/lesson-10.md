# Lesson 10 — Background Jobs with BullMQ

ภาษาไทยอยู่ด้านล่าง / Thai version below

---

## Objectives (EN)
- Offload long-running tasks to background workers
- Use BullMQ with Redis for queues and retries
- Design idempotent and resilient jobs

## Outline (EN)
- BullModule/BullMQ setup and queue config
- Producers, processors, concurrency, retries, backoff
- Error handling and observability for jobs

## Lab (EN)
1) Install and configure BullMQ with Redis
2) Create a queue for email notifications
3) Implement job processor and test retries

## Homework (EN)
- Add a dead-letter queue or failure alerting

---

## วัตถุประสงค์ (TH)
- ย้ายงานที่ใช้เวลานานไปทำเบื้องหลัง
- ใช้ BullMQ และ Redis สำหรับ queue และการ retry
- ออกแบบงานที่ทำซ้ำได้ (idempotent) และทนทาน

## โครงร่าง (TH)
- การตั้งค่า BullModule/BullMQ และ config ของ queue
- Producers, processors, concurrency, retries, backoff
- การจัดการข้อผิดพลาดและการติดตามงาน

## แบบฝึกหัด (TH)
1) ติดตั้งและตั้งค่า BullMQ ร่วมกับ Redis
2) สร้างคิวสำหรับแจ้งเตือนอีเมล
3) สร้างตัวประมวลผลงานและทดสอบการ retry

## การบ้าน (TH)
- เพิ่ม dead-letter queue หรือการแจ้งเตือนเมื่อผิดพลาด
