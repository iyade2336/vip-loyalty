# 🚀 نشر المشروع على Render - دليل سريع

## الخطوة 1: رفع الكود على GitHub

### أ) إنشاء Repository جديد:
1. اذهب إلى: https://github.com/new
2. اسم Repository: `vip-loyalty-platform`
3. اجعله **Public** أو **Private**
4. اضغط **Create repository**

### ب) رفع الكود:

في PowerShell من مجلد المشروع:

```powershell
cd "C:\Users\iyade\OneDrive\Desktop\New folder"

git init
git add .
git commit -m "Initial commit - VIP Loyalty Platform"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/vip-loyalty-platform.git
git push -u origin main
```

**⚠️ مهم:** عدّل `YOUR_USERNAME` إلى اسم المستخدم الخاص بك على GitHub

---

## الخطوة 2: النشر على Render

### أ) إنشاء حساب:
1. اذهب إلى: https://render.com
2. سجل دخول بحساب GitHub
3. اسمح لـ Render بالوصول إلى repositories

### ب) إنشاء قاعدة البيانات:

1. من Dashboard اضغط **"New +"** → **"PostgreSQL"**
2. املأ البيانات:
   - **Name**: `vip-loyalty-db`
   - **Database**: `vip_loyalty`
   - **User**: `vip_admin`
   - **Region**: اختر **Frankfurt** (الأقرب)
   - **Plan**: **Free**
3. اضغط **"Create Database"**
4. انتظر 2-3 دقائق حتى تصبح جاهزة
5. **انسخ "Internal Database URL"** (يبدأ بـ postgresql://)

### ج) نشر Backend:

1. اضغط **"New +"** → **"Web Service"**
2. اختر repository الخاص بك
3. **املأ البيانات:**
   - **Name**: `vip-loyalty-api`
   - **Region**: Frankfurt (نفس قاعدة البيانات)
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: **Free**

4. **أضف Environment Variables:**

اضغط **"Advanced"** → **"Add Environment Variable"** وأضف:

```
NODE_ENV=production
DATABASE_URL=[الصق Internal Database URL هنا]
JWT_SECRET=vip_secret_production_key_12345678
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
ADMIN_EMAIL=admin@viployalty.com
ADMIN_PASSWORD=Admin@123456
```

5. اضغط **"Create Web Service"**

6. **انتظر 5-10 دقائق** حتى ينتهي النشر

7. **شغّل Migrations:**
   - بعد نجاح النشر، اذهب لـ **"Shell"** في صفحة الـ service
   - اكتب: `npm run migrate`
   - اضغط Enter

8. **انسخ URL الخاص بالـ Backend** (مثل: `https://vip-loyalty-api.onrender.com`)

---

## الخطوة 3: ربط Frontend بـ Backend

سأضبطه لك الآن...
