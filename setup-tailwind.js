import fs from "fs";
// ==========================
// 1. تعديل vite.config.js
// ==========================
const vitePath = "vite.config.js";

if (fs.existsSync(vitePath)) {
  let viteContent = fs.readFileSync(vitePath, "utf-8");

  // إضافة import لو مش موجود
  if (!viteContent.includes("@tailwindcss/vite")) {
    viteContent = `import tailwindcss from '@tailwindcss/vite'\n` + viteContent;
  }

  // إضافة plugin جوه plugins
  if (viteContent.includes("plugins: [")) {
    viteContent = viteContent.replace(/plugins:\s*\[(.*?)\]/s, (match, p1) => {
      if (p1.includes("tailwindcss")) return match;
      return `plugins: [${p1}, tailwindcss()]`;
    });
  }

  fs.writeFileSync(vitePath, viteContent);
  console.log("✅ vite.config.js updated");
} else {
  console.log("❌ vite.config.js not found");
}

// ==========================
// 2. تعديل index.css
// ==========================

const cssPath = "src/index.css";

const tailwindImport = `@import "tailwindcss";\n`;

if (fs.existsSync(cssPath)) {
  let cssContent = fs.readFileSync(cssPath, "utf-8");

  // لو Tailwind مش موجود
  if (!cssContent.includes('@import "tailwindcss"')) {
    cssContent = tailwindImport + cssContent;
    fs.writeFileSync(cssPath, cssContent);
    console.log("✅ Tailwind import added to index.css");
  } else {
    console.log("ℹ️ Tailwind already exists in index.css");
  }
} else {
  // لو الملف مش موجود نعمله
  fs.writeFileSync(cssPath, tailwindImport);
  console.log("✅ index.css created with Tailwind import");
}
