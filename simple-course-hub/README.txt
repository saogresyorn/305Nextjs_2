วิธีใช้ไฟล์ชุดนี้ (เวอร์ชันเรียบง่าย)
=====================================

1. สร้างโปรเจกต์จริงก่อน (ต้องมีเน็ต):
   npx create-next-app@latest next-course-hub
   ตอบคำถาม: TypeScript=Yes, ESLint=Yes, Tailwind CSS=No,
   src directory=Yes, App Router=Yes, Import alias=Yes (@/*)

2. คัดลอกไฟล์ในโฟลเดอร์นี้ทับไฟล์ในโปรเจกต์ที่สร้างไว้:
   src/app/page.tsx
   src/app/layout.tsx
   src/app/globals.css
   src/app/courses/page.tsx   (สร้างโฟลเดอร์ courses เอง)
   src/app/about/page.tsx     (สร้างโฟลเดอร์ about เอง)
   src/components/Navbar.tsx  (สร้างโฟลเดอร์ components เอง)

3. รัน:
   cd next-course-hub
   npm run dev
   เปิด http://localhost:3000

4. ก่อนส่งงาน:
   npx tsc --noEmit
   npm run build
