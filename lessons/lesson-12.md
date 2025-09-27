# Lesson 12 — Deployment: Docker and CI

ภาษาไทยอยู่ด้านล่าง / Thai version below

---

## Objectives (EN)
- Containerize NestJS app with Docker
- Configure environments for production
- Set up basic CI pipeline

## Outline (EN)
- Multi-stage Dockerfile for build/runtime
- Env hardening and config for prod
- CI: lint, test, build

## Lab (EN)
1) Create multi-stage `Dockerfile`
2) Add `docker-compose.yml` for app + DB
3) Add GitHub Actions workflow for CI

## Homework (EN)
- Add healthcheck and readiness probes configs

---

## วัตถุประสงค์ (TH)
- สร้าง container ให้แอป NestJS ด้วย Docker
- ปรับ environment สำหรับ production
- ตั้งค่า CI ขั้นพื้นฐาน

## โครงร่าง (TH)
- Multi-stage Dockerfile สำหรับ build/runtime
- ปรับแต่ง environment และ config สำหรับ prod
- CI: lint, test, build

## แบบฝึกหัด (TH)
1) สร้าง `Dockerfile` แบบ multi-stage
2) เพิ่ม `docker-compose.yml` สำหรับ app + DB
3) เพิ่ม workflow ของ GitHub Actions สำหรับ CI

## การบ้าน (TH)
- เพิ่ม healthcheck และ readiness probes
