# Lesson 03 — Modules, Config, Environments

ภาษาไทยอยู่ด้านล่าง / Thai version below

---

## Objectives (EN)
- Structure apps with feature modules
- Manage configuration and environment variables
- Provide typed, validated configuration

## Outline (EN)
- Modules: feature, shared, core modules
- ConfigModule: loading `.env`, schema validation (zod/joi)
- Environment separation: dev/test/prod

## Lab (EN)
1) Create `ConfigModule` and load `.env`
2) Validate config with `joi` or `zod`
3) Provide typed `AppConfig` and inject where needed

## Homework (EN)
- Split configs by environment and verify in tests

---

## วัตถุประสงค์ (TH)
- จัดโครงสร้างแอปด้วย feature modules
- จัดการ config และ environment variables
- ทำให้ config มี type และผ่านการตรวจสอบ

## โครงร่าง (TH)
- Modules: feature, shared, core
- ConfigModule: โหลด `.env`, ตรวจสอบด้วย schema (zod/joi)
- แยก environment: dev/test/prod

## แบบฝึกหัด (TH)
1) สร้าง `ConfigModule` และโหลด `.env`
2) ตรวจสอบ config ด้วย `joi` หรือ `zod`
3) สร้าง `AppConfig` แบบมี type และ inject ในที่ที่ต้องใช้

## การบ้าน (TH)
- แยก config ตาม environment และทดสอบให้ทำงานถูกต้อง
