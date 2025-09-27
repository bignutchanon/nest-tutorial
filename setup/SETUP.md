# Environment Setup / การตั้งค่าเครื่อง

ภาษาไทยอยู่ด้านล่าง / Thai version below

---

## Prerequisites (EN)
- Node.js LTS (v20+ recommended)
- Git
- Package manager: pnpm (preferred for this course)
- Docker Desktop (recommended for DB and services)

### Install Node.js
- macOS: Use Homebrew or nvm
  - Homebrew: `brew install node`
  - nvm: `brew install nvm && mkdir -p ~/.nvm && echo 'export NVM_DIR="$HOME/.nvm"' >> ~/.zshrc && echo 'source $(brew --prefix nvm)/nvm.sh' >> ~/.zshrc && source ~/.zshrc && nvm install --lts`
- Windows: Use `nvm-windows` (`https://github.com/coreybutler/nvm-windows`)
- Linux: Use `nvm` from `https://github.com/nvm-sh/nvm`

### Verify
```bash
node -v
pnpm -v
```

### Nest CLI (optional but convenient)
- Global install:
```bash
pnpm add -g @nestjs/cli
```
- Or without global install (recommended):
```bash
pnpm dlx @nestjs/cli --help
```

### pnpm installation
- If you don't have pnpm:
```bash
npm i -g pnpm
```

### Docker
- Install Docker Desktop and ensure it is running
- Verify: `docker version`

---

## Project Bootstrap (EN)
You can start a fresh Nest project for exercises or reuse a single workspace.

- New project (with pnpm):
```bash
pnpm dlx @nestjs/cli new hero-api --package-manager pnpm
cd hero-api
pnpm start:dev
```
- Or without CLI:
```bash
pnpm init -y
pnpm add @nestjs/common @nestjs/core reflect-metadata rxjs
pnpm add -D @nestjs/cli @nestjs/testing typescript ts-node ts-node-dev @types/node
```

Recommended VS Code extensions:
- ESLint
- Prettier
- Prisma (if using Prisma)
- Thunder Client / REST Client

---

## Troubleshooting (EN)
- Node version mismatch: use nvm to switch to LTS
- Port in use: change `PORT` in `.env` or stop the process
- TS cannot find decorators/emit: ensure `tsconfig.json` has `experimentalDecorators` and `emitDecoratorMetadata` set to true
- Docker cannot start: check virtualization and available resources
- Prisma migration errors: delete `.prisma/client` and `node_modules`, then reinstall

---

## การเตรียมความพร้อม (TH)
- ติดตั้ง Node.js LTS (แนะนำ v20+), Git และตัวจัดการแพ็กเกจ: pnpm (คอร์สนี้ใช้ pnpm เป็นค่าเริ่มต้น)
- ติดตั้ง Docker Desktop เพื่อใช้ฐานข้อมูลและบริการต่าง ๆ

### การติดตั้ง Node.js
- macOS: ใช้ Homebrew หรือ nvm
- Windows: ใช้ `nvm-windows`
- Linux: ใช้ `nvm`

### ตรวจสอบ
```bash
node -v
pnpm -v
```

### Nest CLI (ไม่บังคับ แต่สะดวก)
- ติดตั้งแบบ global:
```bash
pnpm add -g @nestjs/cli
```
- หรือไม่ติดตั้งแบบ global (แนะนำ):
```bash
pnpm dlx @nestjs/cli --help
```

### ติดตั้ง pnpm
- หากยังไม่มี pnpm:
```bash
npm i -g pnpm
```

### Docker
- ติดตั้งและเปิด Docker Desktop
- ตรวจสอบ: `docker version`

---

## เริ่มโปรเจกต์ (TH)
- โปรเจกต์ใหม่ด้วย pnpm:
```bash
pnpm dlx @nestjs/cli new hero-api --package-manager pnpm
cd hero-api
pnpm start:dev
```
- แบบไม่ใช้ CLI:
```bash
pnpm init -y
pnpm add @nestjs/common @nestjs/core reflect-metadata rxjs
pnpm add -D @nestjs/cli @nestjs/testing typescript ts-node ts-node-dev @types/node
```

ส่วนขยาย VS Code ที่แนะนำ:
- ESLint, Prettier, Prisma, Thunder Client / REST Client

---

## แก้ปัญหาเบื้องต้น (TH)
- เวอร์ชัน Node ไม่ตรง: ใช้ nvm เปลี่ยนเป็น LTS
- พอร์ตกำลังถูกใช้งาน: เปลี่ยน `PORT` ใน `.env` หรือหยุดโปรเซส
- TypeScript หา decorator/emit ไม่เจอ: ตั้งค่า `experimentalDecorators` และ `emitDecoratorMetadata` เป็น true ใน `tsconfig.json`
- Docker เปิดไม่ได้: ตรวจสอบการเปิด virtualization และทรัพยากรเครื่อง
- Prisma migration ผิดพลาด: ลบ `.prisma/client` และ `node_modules` แล้วติดตั้งใหม่
