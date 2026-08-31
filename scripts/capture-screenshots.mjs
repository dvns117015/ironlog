import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const OUT = 'resources/screenshots'
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({ channel: 'chrome' })
const context = await browser.newContext({
  viewport: { width: 412, height: 915 },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
  colorScheme: 'dark',
})
const page = await context.newPage()

const BASE = 'http://localhost:4173'

async function shot(name) {
  await page.waitForTimeout(300)
  await page.screenshot({ path: `${OUT}/${name}.png` })
  console.log(`captured ${name}`)
}

await page.goto(BASE)

// Log in with the already-confirmed Supabase test account
await page.getByPlaceholder('Email').fill('dvns117015+test1@gmail.com')
await page.getByPlaceholder('Mật khẩu').fill('demo12345')
await page.locator('button[type="submit"]').click()
await page.waitForTimeout(800)

// --- Seed a couple of realistic workouts via the UI ---
async function doWorkout(templateName, kgBoost = 0) {
  await page.goto(`${BASE}/workout/new`)
  await page.getByText(templateName, { exact: true }).click()
  await page.getByRole('button', { name: /Bắt đầu tập/ }).click()
  await page.waitForTimeout(300)
  const doneButtons = page.getByLabel('Đánh dấu hoàn thành')
  const count = await doneButtons.count()
  for (let i = 0; i < Math.min(count, 9); i++) {
    await doneButtons.nth(i).click()
    await page.waitForTimeout(80)
  }
  await page.waitForTimeout(3200) // let PR toast auto-dismiss
  await page.getByRole('button', { name: 'Xong' }).click()
  await page.waitForTimeout(400)
}

await doWorkout('Push (Đẩy)')
await doWorkout('Legs (Chân)')

// 1. Dashboard
await page.goto(BASE)
await page.waitForTimeout(300)
await shot('01-dashboard')

// 2. Active workout (start a new one, do one set, capture with rest timer + PR)
await page.goto(`${BASE}/workout/new`)
await page.getByText('StrongLifts 5×5', { exact: true }).click()
await page.getByRole('button', { name: /Bắt đầu tập/ }).click()
await page.waitForTimeout(300)
// bump first set kg up so it's a new PR, then mark done to trigger PR toast + rest timer
const firstKgPlus = page.getByLabel('Tăng kg').first()
for (let i = 0; i < 6; i++) await firstKgPlus.click()
await page.getByLabel('Đánh dấu hoàn thành').first().click()
await shot('02-active-workout')
await page.waitForTimeout(3200) // let PR toast auto-dismiss before navigating away

// finish this session so history has 3 entries
await page.getByRole('button', { name: 'Xong' }).click()
await page.waitForTimeout(300)

// 3. History
await page.goto(`${BASE}/history`)
await page.waitForTimeout(300)
await shot('03-history')

// 4. Exercise library with PR badges
await page.goto(`${BASE}/exercises`)
await page.waitForTimeout(300)
await shot('04-exercise-library')

await browser.close()
console.log('done')
