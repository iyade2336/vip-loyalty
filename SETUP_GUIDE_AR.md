# 🚀 دليل إعداد Backend - VIP Loyalty Platform

## المشكلة الحالية:
1. ❌ PostgreSQL غير مثبت أو غير مشغل
2. ❌ ملف .env غير مُعد بشكل صحيح

---

## ✅ الحل السريع - خطوة بخطوة:

### الخطوة 1: تثبيت PostgreSQL

**الطريقة الأسهل - باستخدام Docker:**
1. حمّل Docker Desktop من: https://www.docker.com/products/docker-desktop/
2. ثبّت وشغّل Docker
3. في PowerShell، شغّل هذا الأمر:

```powershell
docker run --name vip-postgres -e POSTGRES_PASSWORD=mypassword -e POSTGRES_DB=vip_loyalty -p 5432:5432 -d postgres:14
```

**أو الطريقة التقليدية:**
1. حمّل PostgreSQL من: https://www.postgresql.org/download/windows/
2. ثبّت البرنامج
3. اختر كلمة مرور قوية واحفظها
4. استخدم المنفذ الافتراضي: 5432

---

### الخطوة 2: إعداد ملف .env

افتح ملف `backend/.env` (أو أنشئه من .env.example) وضع هذا المحتوى:

```env
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/vip_loyalty
JWT_SECRET=vip_loyalty_secret_key_12345
CORS_ORIGIN=http://localhost:5173
ADMIN_EMAIL=admin@viployalty.com
ADMIN_PASSWORD=Admin@123456
```

**مهم:** عدّل `YOUR_PASSWORD` إلى كلمة المرور التي اخترتها عند تثبيت PostgreSQL.

إذا استخدمت Docker، استخدم:
```env
DATABASE_URL=postgresql://postgres:mypassword@localhost:5432/vip_loyalty
```

---

### الخطوة 3: تشغيل Migrations

في terminal Backend:

```powershell
cd backend
npm run migrate
```

يجب أن ترى:
```
✅ All migrations completed successfully
📋 Admin Credentials: ...
```

---

### الخطوة 4: تشغيل Backend

```powershell
npm run dev
```

يجب أن ترى:
```
🚀 Server running on port 5000
✅ Connected to PostgreSQL database
```

---

## 🎯 بعد النجاح:

1. افتح المتصفح على: http://localhost:5173
2. سجل دخول بـ:
   - Email: admin@viployalty.com
   - Password: Admin@123456

---

## ⚡ حل المشاكل الشائعة:

### ECONNREFUSED (فشل الاتصال بقاعدة البيانات):
- تأكد من أن PostgreSQL مشغل
- تحقق من كلمة المرور في .env
- تأكد من المنفذ 5432

### EADDRINUSE (المنفذ 5000 مستخدم):
```powershell
# أوقف العملية:
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process -Force
```

### قاعدة البيانات غير موجودة:
```sql
-- افتح psql أو pgAdmin وشغّل:
CREATE DATABASE vip_loyalty;
```

---

## 📞 هل تحتاج مساعدة؟

إذا واجهت أي مشكلة، أخبرني بالخطوة التي أنت فيها!
