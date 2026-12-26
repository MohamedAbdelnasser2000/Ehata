import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const outDir = "G:/All Projects/portfolio/public/images/projects/hr-system";
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1920, height: 1080 },
  locale: "ar-EG",
});
const page = await context.newPage();

async function login(email, password) {
  await page.goto("http://127.0.0.1:5089/Identity/Account/Login");
  await page.getByRole("textbox", { name: /البريد الإلكتروني|email/i }).fill(email);
  await page.locator('input[type="password"]').fill(password);
  await page.getByRole("button", { name: /دخول|log in/i }).click();
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => {
    localStorage.setItem("erp-theme", "light");
    document.documentElement.setAttribute("data-theme", "light");
    document.body.setAttribute("data-theme", "light");
  });
}

async function capture(name, path) {
  await page.goto(`http://127.0.0.1:5089${path}`);
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => {
    localStorage.setItem("erp-theme", "light");
    document.documentElement.setAttribute("data-theme", "light");
    document.body.setAttribute("data-theme", "light");
  });
  await page.screenshot({
    path: `${outDir}/${name}.png`,
    fullPage: false,
    animations: "disabled",
  });
}

async function logout() {
  await page.goto("http://127.0.0.1:5089/Identity/Account/Logout");
  await page.waitForLoadState("networkidle");
  const button = page.getByRole("button", { name: /تسجيل الخروج|logout/i });
  if (await button.count()) {
    await button.first().click();
    await page.waitForLoadState("networkidle");
  }
}

await login("hr@hrms.local", "HrManager@Dev!2026");
for (const [name, path] of [
  ["hr-dashboard", "/HR/Dashboard"],
  ["hr-departments", "/HR/Departments"],
  ["hr-employees", "/HR/Employees"],
  ["hr-org-chart", "/HR/OrgChart"],
  ["hr-positions", "/HR/Positions"],
  ["hr-contracts", "/HR/Contracts"],
  ["hr-attendance", "/HR/Attendance"],
  ["hr-attendance-settings", "/HR/AttendanceSettings"],
  ["hr-attendance-shifts", "/HR/AttendanceShifts"],
  ["hr-employee-shifts", "/HR/EmployeeShifts"],
  ["hr-attendance-corrections", "/HR/AttendanceCorrections"],
  ["hr-leave-types", "/HR/LeaveTypes"],
  ["hr-leave-allocations", "/HR/LeaveAllocations"],
  ["hr-leaves", "/HR/Leaves"],
  ["hr-overtime", "/HR/Overtime/RequestOvertime"],
  ["hr-payroll", "/HR/Payroll"],
  ["hr-allowances", "/HR/Allowances"],
  ["hr-deductions", "/HR/Deductions"],
  ["hr-loans", "/HR/Loans"],
  ["hr-benefits", "/HR/Benefits"],
  ["hr-training", "/HR/Training"],
  ["hr-disciplinary", "/HR/Disciplinary"],
  ["hr-recruitment", "/HR/Recruitment/Dashboard"],
  ["hr-recruitment-vacancies", "/HR/Recruitment/Vacancies"],
  ["hr-recruitment-applications", "/HR/Recruitment/Applications"],
  ["hr-recruitment-interviews", "/HR/Recruitment/Interviews"],
  ["hr-recruitment-offers", "/HR/Offers"],
  ["hr-assets", "/HR/Assets"],
  ["hr-policies", "/HR/Policies"],
  ["hr-letters", "/HR/Letters"],
  ["hr-career", "/HR/Career"],
  ["hr-approvals", "/HR/Approvals"],
  ["hr-reports", "/HR/Reports"],
  ["hr-notifications", "/HR/Notifications"],
]) {
  await capture(name, path);
}

await logout();
await login("employee@hrms.local", "Employee@Dev!2026");
for (const [name, path] of [
  ["employee-dashboard", "/HR/MyDashboard"],
  ["employee-profile", "/HR/MyProfile"],
  ["employee-attendance", "/HR/MyAttendance"],
  ["employee-leaves", "/HR/MyLeaves"],
  ["employee-documents", "/HR/MyDocuments"],
  ["employee-requests", "/HR/MyRequests"],
  ["employee-salary", "/HR/MySalary"],
  ["employee-policies", "/HR/MyPolicies"],
]) {
  await capture(name, path);
}

await logout();
await login("director@hrms.local", "Director@Dev!2026");
for (const [name, path] of [
  ["director-dashboard", "/Director/Dashboard"],
  ["director-hr-dashboard", "/HR/Dashboard"],
  ["director-performance", "/HR/Performance"],
  ["director-performance-analytics", "/HR/Performance/Analytics"],
  ["director-reports", "/HR/Reports"],
]) {
  await capture(name, path);
}

await logout();
await login("admin@hrms.local", "Admin@Dev!2026");
for (const [name, path] of [
  ["admin-users", "/Security/Users/Index"],
  ["admin-roles", "/Admin/Roles"],
  ["admin-permissions", "/Security/Permissions/Index"],
  ["admin-audit", "/Security/AuditLogs"],
  ["admin-two-factor", "/Security/TwoFactor"],
  ["admin-integrations", "/Admin/Integrations"],
  ["admin-company-settings", "/Admin/CompanySettings"],
]) {
  await capture(name, path);
}

await browser.close();
