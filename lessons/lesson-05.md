# Lesson 05 — Database with Prisma (or TypeORM)

ภาษาไทยอยู่ด้านล่าง / Thai version below

---

## Objectives (EN)
- Integrate a relational database with Nest (PostgreSQL)
- Use Prisma (or TypeORM) for schema, migrations, and queries
- Structure repositories and services cleanly

## Outline (EN)
- Installing Prisma and generating client
- Modeling schema: users, posts (or domain entities)
- Migrations and seeding
- Repository-service-controller flow

## Lab (EN)
1) Add Prisma to the project and init schema
2) Create `User` model and run migration
3) Implement `UsersRepository` and `UsersService`
4) Seed and test CRUD via controller

## Homework (EN)
- Add a second entity with relation and CRUD endpoints
- Write e2e test to cover DB flow

---

## วัตถุประสงค์ (TH)
- เชื่อมฐานข้อมูลเชิงสัมพันธ์กับ Nest (PostgreSQL)
- ใช้ Prisma (หรือ TypeORM) สำหรับ schema, migrations, queries
- จัดโครงสร้าง repository และ service อย่างเป็นระเบียบ

## โครงร่าง (TH)
- ติดตั้ง Prisma และ generate client
- ออกแบบ schema: users, posts (หรือโดเมนของคุณ)
- Migrations และ seeding
- การไหลของ repository-service-controller

## แบบฝึกหัด (TH)
1) เพิ่ม Prisma และตั้งค่า schema
2) สร้างโมเดล `User` และรัน migration
3) สร้าง `UsersRepository` และ `UsersService`
4) Seed และทดสอบ CRUD ผ่าน controller

## การบ้าน (TH)
- เพิ่ม entity ที่สอง พร้อมความสัมพันธ์และ endpoints
- เขียน e2e test ครอบคลุมการทำงานกับ DB
