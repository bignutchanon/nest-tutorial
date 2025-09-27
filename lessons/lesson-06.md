# Lesson 06 — Authentication (JWT) and Authorization (RBAC)

ภาษาไทยอยู่ด้านล่าง / Thai version below

---

## Objectives (EN)
- Implement JWT-based authentication using Passport
- Protect routes and add role-based access control (RBAC)
- Store hashed passwords securely

## Outline (EN)
- AuthModule: local strategy, JWT strategy, guards
- Password hashing with bcrypt
- RBAC: roles decorator and guard

## Lab (EN)
1) Create `AuthModule` with login and signup
2) Implement `LocalStrategy` and `JwtStrategy`
3) Add `RolesGuard` and protect admin routes
4) Hash passwords and validate on login

## Homework (EN)
- Add refresh tokens or short-lived access tokens
- Write e2e tests for auth flows

---

## วัตถุประสงค์ (TH)
- ทำระบบ auth ด้วย JWT และ Passport
- ป้องกัน route และเพิ่ม RBAC
- เก็บรหัสผ่านแบบ hash อย่างปลอดภัย

## โครงร่าง (TH)
- AuthModule: local strategy, JWT strategy, guards
- การ hash ด้วย bcrypt
- RBAC: roles decorator และ guard

## แบบฝึกหัด (TH)
1) สร้าง `AuthModule` พร้อม login และ signup
2) ทำ `LocalStrategy` และ `JwtStrategy`
3) เพิ่ม `RolesGuard` เพื่อป้องกัน route ฝั่งผู้ดูแล
4) Hash รหัสผ่านและตรวจสอบตอน login

## การบ้าน (TH)
- เพิ่ม refresh tokens หรือ access tokens อายุสั้น
- เขียน e2e tests ครอบคลุม flow ของ auth
