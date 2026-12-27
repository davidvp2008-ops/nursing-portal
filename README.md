# מניפת הסיעוד — מרכז כלים ופרויקטים לאחיות ולאנשי מקצוע

אתר סטטי (ללא צורך בבנייה / Build) המרכז את כל 6 תחומי הליבה ו-23 הכלים והפרויקטים הקליניים במניפה אינטראקטיבית פתוחה.

## מבנה התיקייה

- `index.html` — עמוד הבית
- `styles.css` — עיצוב המניפה הפתוחה והרקע
- `app.js` — נתוני התחומים והפרויקטים, חיפוש, סינון ומועדפים
- `favicon.svg` — סמל האתר ללשונית הדפדפן
- `assets/nursing-bg.jpg` — איור הרקע המותאם לעולם הסיעוד
- `vercel.json` — הגדרות אבטחה ומטמון ל-Vercel
- `.nojekyll` ו-`.github/workflows/deploy-pages.yml` — תצורה מוכנה ל-GitHub Pages

---

## העלאה ל-Vercel

### אפשרות א׳ — ישירות מתיקיית `nursing-portal` דרך ה-CLI
```bash
cd nursing-portal
npx vercel --prod
```

### אפשרות ב׳ — דרך ממשק Vercel (מחובר ל-GitHub)
1. העלו את תוכן התיקייה `nursing-portal` לריפוזיטורי חדש ב-GitHub (או דחפו כחלק מריפוזיטורי קיים).
2. היכנסו ל-[vercel.com/new](https://vercel.com/new) ובחרו את הריפוזיטורי.
3. אם התיקייה נמצאת בתוך ריפוזיטורי גדול יותר, הגדירו **Root Directory** ל-`nursing-portal`.
4. השאירו **Framework Preset** על `Other` (ללא Build Command) ולחצו **Deploy**.

---

## העלאה ל-GitHub Pages

1. צרו ריפוזיטורי חדש ב-GitHub והעלו אליו את כל הקבצים שבתוך תיקיית `nursing-portal` (כולל `.nojekyll` ו-`.github/workflows/deploy-pages.yml`).
2. בריפוזיטורי ב-GitHub עברו ל-**Settings → Pages**.
3. תחת **Build and deployment**:
   - בחרו **Source: GitHub Actions** (פריסה אוטומטית בכל push ל-`main`), **או**
   - בחרו **Deploy from a branch** → ענף `main` ותיקיית `/(root)`.
4. תוך דקה האתר יהיה זמין בכתובת `https://<username>.github.io/<repo-name>/`.
