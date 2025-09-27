# Lesson 04 — Validation, Pipes, Filters, Interceptors

ภาษาไทยอยู่ด้านล่าง / Thai version below

---

## Objectives (EN)
- Validate input with class-validator and class-transformer
- Use Pipes, Exception Filters, and Interceptors
- Handle errors and transform responses consistently

## Outline (EN)
- ValidationPipe global setup
- Built-in and custom pipes
- HttpException and custom filters
- Interceptors: logging, transform, timeout

## Lab (EN)
1) Enable global `ValidationPipe` with whitelist and transform
2) Add DTO validation for `Users`
3) Create `HttpExceptionFilter` for error shape
4) Add a response-transform interceptor

## Homework (EN)
- Add a timeout interceptor for slow routes
- Write unit tests for custom pipe and filter

---

## วัตถุประสงค์ (TH)
- ตรวจสอบความถูกต้องของข้อมูลด้วย class-validator และ class-transformer
- ใช้ Pipes, Exception Filters และ Interceptors
- จัดการข้อผิดพลาดและรูปแบบ response ให้สม่ำเสมอ

## โครงร่าง (TH)
- ตั้งค่า ValidationPipe แบบ global
- Pipes ที่มีให้และการสร้าง pipe เอง
- HttpException และ custom filters
- Interceptors: logging, transform, timeout

## แบบฝึกหัด (TH)
1) เปิดใช้ `ValidationPipe` แบบ global พร้อม whitelist และ transform
2) เพิ่มการตรวจสอบ DTO ของ `Users`
3) สร้าง `HttpExceptionFilter` เพื่อกำหนดรูปแบบ error
4) เพิ่ม interceptor สำหรับแปลง response

## การบ้าน (TH)
- เพิ่ม timeout interceptor สำหรับ route ที่ช้า
- เขียน unit tests ให้กับ custom pipe และ filter
