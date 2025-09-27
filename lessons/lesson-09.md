# Lesson 09 — Caching, Rate Limiting, Throttling

ภาษาไทยอยู่ด้านล่าง / Thai version below

---

## Objectives (EN)
- Add caching for high-traffic endpoints
- Implement rate limiting/throttling
- Measure performance impact

## Outline (EN)
- CacheModule and store options (memory/Redis)
- Interceptor-based caching patterns
- ThrottlerModule for rate limiting

## Lab (EN)
1) Add `CacheModule` and cache a list endpoint
2) Configure Redis cache if available
3) Add `ThrottlerModule` and protect auth endpoints

## Homework (EN)
- Add cache invalidation strategy for write operations

---

## วัตถุประสงค์ (TH)
- เพิ่ม caching ให้ endpoint ที่ถูกเรียกบ่อย
- ทำ rate limiting/throttling
- วัดผลกระทบด้านประสิทธิภาพ

## โครงร่าง (TH)
- CacheModule และตัวเลือก storage (memory/Redis)
- รูปแบบการ cache ด้วย interceptor
- ThrottlerModule สำหรับ rate limiting

## แบบฝึกหัด (TH)
1) เพิ่ม `CacheModule` และ cache ให้ list endpoint
2) ตั้งค่า Redis cache ถ้ามี
3) เพิ่ม `ThrottlerModule` เพื่อป้องกัน endpoint ที่เกี่ยวกับ auth

## การบ้าน (TH)
- วางแผน cache invalidation สำหรับการเขียนข้อมูล
