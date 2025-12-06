import gulp from "gulp";
import shell from "gulp-shell";

const { series } = gulp;

// تشغيل Parcel dev server
export const parcelServe = () => {
  return shell.task(["npx parcel src/index.html"])();
};

// بناء (build) بواسطة Parcel
export const parcelBuild = () => {
  return shell.task(["npx parcel build src/index.html --dist-dir dist"])();
};

// تشغيل اختبارات الوحدة (mocha)
export const testUnit = () => {
  return shell.task(["npx mocha --exit"])();
};

// تشغيل Cypress E2E (يفترض أن السيرفر يعمل في تيرمنال آخر)
export const testE2E = () => {
  return shell.task(["npx cypress run"])();
};

// مهمة افتراضية: serve
export default series(parcelServe);
export const build = series(parcelBuild);
export const test = series(testUnit);
export const e2e = series(testE2E);
export const ci = series(parcelBuild, testUnit, testE2E);
