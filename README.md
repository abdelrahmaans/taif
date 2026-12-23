# الطيف — Taif Note

صفحة هبوط عربية متجاوبة لعلامة الطيف، تعرض NoteBox والدفاتر والمنتجات الورقية باستخدام التصاميم الأصلية الواردة في ملف المصدر. الموقع واجهة عرض واستفسار، بلا أسعار أو مخزون أو دفع إلكتروني.

الواجهة الثابتة تعمل عبر `pnpm dev:static` وتُبنى عبر `pnpm build:static` إلى `dist/public`. صور المنتجات الأربعة في `client/public/images/`، ومحتوى الصفحة في `client/src/pages/Home.tsx`.

روابط WhatsApp مهيأة برسائل استفسار مسبقة، لكنها تفتح مشاركة WhatsApp العامة لعدم توفر رقم العلامة؛ حدّثها بالرقم الرسمي عند استلامه.

- `pnpm dev`: development server; honors `PORT` (default 3000).
- `pnpm build` / `pnpm start`: build and serve `dist/index.js` and `dist/public/`.
- `pnpm db:migrate`: apply checked-in migrations. `pnpm db:push`: generate and apply new schema changes.
- `pnpm check` / `pnpm test`: types and application tests.

Start with the Webdev skill's default-template guide. Platform login, storage, payments and service contracts live in its shared references; read the relevant capability before extending its helper.

`server/_core/publicConfig.ts` exposes only named public runtime values. Private keys stay server-side. The platform serves managed `/manus-storage/` assets; the application does not register a second proxy.

Platform configuration is readable and editable through `webdev.config`. Default settings are initial values, not enforced constraints. The agent may modify the files, commands and configuration or follow the flexible guide for another stack.
