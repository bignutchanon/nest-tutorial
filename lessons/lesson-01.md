# Lesson 01 — Foundations: Node, TypeScript, NestJS

ภาษาไทยอยู่ด้านล่าง / Thai version below

---

## Objectives (EN)
- Understand why NestJS and its architecture
- Refresh Node.js and TypeScript essentials for backend
- Scaffold a new Nest project and run it

## Outline (EN)
- NestJS overview and patterns (modules, providers, controllers)
- TypeScript in Node: tsconfig, decorators, DI
- Create project with Nest CLI, explore structure

## Lab (EN)
1) Create a new project: `pnpm dlx @nestjs/cli new hello-api --package-manager pnpm`
2) Run dev server: `cd hello-api && pnpm start:dev`
3) Add a `HelloController` that returns a greeting
4) Add a `HelloService` injected via DI

## Homework (EN)
- Add an endpoint `GET /health` that returns app status and version
- Read Nest docs: Fundamentals → Providers, Controllers

---

## วัตถุประสงค์ (TH)
- เข้าใจสาเหตุที่ใช้ NestJS และสถาปัตยกรรมของมัน
- ทบทวนพื้นฐาน Node.js และ TypeScript สำหรับ backend
- สร้างโปรเจกต์ Nest และรัน

## โครงร่าง (TH)
- ภาพรวม NestJS และ pattern ต่าง ๆ (modules, providers, controllers)
- TypeScript บน Node: tsconfig, decorators, DI
- สร้างโปรเจกต์ด้วย Nest CLI และสำรวจโครงสร้าง

## แบบฝึกหัด (TH)
1) สร้างโปรเจกต์ใหม่: `pnpm dlx @nestjs/cli new hello-api --package-manager pnpm`
2) รันเซิร์ฟเวอร์ dev: `cd hello-api && pnpm start:dev`
3) เพิ่ม `HelloController` สำหรับข้อความทักทาย
4) เพิ่ม `HelloService` และ inject ผ่าน DI

## การบ้าน (TH)
- เพิ่ม endpoint `GET /health` ที่ส่งสถานะและเวอร์ชันของระบบ
- อ่านเอกสาร Nest หัวข้อ Fundamentals → Providers, Controllers
