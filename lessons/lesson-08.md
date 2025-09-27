# Lesson 08 — Testing: Unit and E2E

ภาษาไทยอยู่ด้านล่าง / Thai version below

---

## Objectives (EN)
- Write unit tests with Jest for services and utilities
- Write e2e tests with Supertest for controllers
- Use testing module and overrides

## Outline (EN)
- Unit testing services with mocked repositories
- E2E with Nest application factory
- Test data setup/teardown

## Lab (EN)
1) Add unit tests for `UsersService`
2) Add e2e tests for `UsersController` with in-memory DB or test DB
3) Configure CI to run tests

## Homework (EN)
- Add coverage thresholds and refactor failing code

---

## วัตถุประสงค์ (TH)
- เขียน unit tests ด้วย Jest สำหรับ service และ utility
- เขียน e2e tests ด้วย Supertest สำหรับ controller
- ใช้ testing module และ override dependencies

## โครงร่าง (TH)
- ทดสอบ service แบบ unit โดย mock repository
- E2E ด้วย Nest application factory
- การเตรียมและล้างข้อมูลทดสอบ

## แบบฝึกหัด (TH)
1) เพิ่ม unit tests ให้ `UsersService`
2) เพิ่ม e2e tests ให้ `UsersController` โดยใช้ in-memory DB หรือ test DB
3) ตั้งค่า CI ให้รันการทดสอบ

## การบ้าน (TH)
- ตั้งค่า coverage thresholds และปรับปรุงโค้ดที่ทดสอบไม่ผ่าน
