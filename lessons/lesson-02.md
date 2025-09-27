# Lesson 02 — Controllers, Providers, Dependency Injection

ภาษาไทยอยู่ด้านล่าง / Thai version below

---

## Objectives (EN)
- Master controllers, routing, and route params
- Build and inject services (providers)
- Understand DI scopes and provider registration

## Outline (EN)
- Controllers: decorators, params, query, body
- Providers: classes, factory providers, value providers
- DI scopes: default, request-scoped, transient

## Lab (EN)
1) Create `UsersModule`, `UsersController`, `UsersService`
2) Implement CRUD stubs with DTOs
3) Inject `UsersService` into `UsersController`

## Homework (EN)
- Add validation to create/update user DTOs (next lesson preview)
- Write unit tests for `UsersService` methods (basic)

---

## วัตถุประสงค์ (TH)
- เข้าใจการทำงานของ controllers และ routing
- สร้างและ inject services (providers)
- เข้าใจขอบเขตของ DI และการลงทะเบียน provider

## โครงร่าง (TH)
- Controllers: decorators, params, query, body
- Providers: classes, factory providers, value providers
- DI scopes: default, request-scoped, transient

## แบบฝึกหัด (TH)
1) สร้าง `UsersModule`, `UsersController`, `UsersService`
2) สร้าง CRUD stubs พร้อม DTOs
3) Inject `UsersService` เข้า `UsersController`

## การบ้าน (TH)
- เพิ่ม validation ให้กับ DTOs สำหรับ create/update user (เกริ่นบทถัดไป)
- เขียน unit tests เบื้องต้นให้ `UsersService`
