# Lesson 11 — Observability: Logging, Metrics, Tracing

ภาษาไทยอยู่ด้านล่าง / Thai version below

---

## Objectives (EN)
- Add structured logging and log correlation
- Expose metrics with Prometheus format
- Understand distributed tracing basics

## Outline (EN)
- Logger customization and interceptors for request logs
- MetricsModule (Prometheus), counters, histograms
- OpenTelemetry overview for tracing

## Lab (EN)
1) Implement a request logging interceptor with correlation IDs
2) Expose `/metrics` endpoint with Prometheus
3) Add basic timings for key endpoints

## Homework (EN)
- Integrate OpenTelemetry SDK and export traces locally

---

## วัตถุประสงค์ (TH)
- เพิ่ม logging แบบ structured และการเชื่อมโยง log
- เปิด metrics ในรูปแบบ Prometheus
- เข้าใจพื้นฐานของ distributed tracing

## โครงร่าง (TH)
- ปรับแต่ง Logger และ interceptors สำหรับ request logs
- MetricsModule (Prometheus), counters, histograms
- ภาพรวม OpenTelemetry สำหรับ tracing

## แบบฝึกหัด (TH)
1) สร้าง interceptor เพื่อบันทึก request พร้อม correlation IDs
2) เปิด endpoint `/metrics` ในรูปแบบ Prometheus
3) เพิ่มการจับเวลาให้ endpoint สำคัญ

## การบ้าน (TH)
- เชื่อม OpenTelemetry SDK และส่งออก traces ในเครื่อง
