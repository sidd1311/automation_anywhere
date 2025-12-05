# Automation Anywhere – Playwright Tests

## 1. Install Dependencies

```bash
npm i
```

## 2. Setup Environment File

Copy `.env.example` → `.env` and fill your AA credentials + base URL.

## 3. Run Test Cases

### Use Case 1 – Message Box (UI)

```bash
npx playwright test tests/ui/usecase1-message-box.spec.js
```

### Use Case 2 – Form + Upload (UI)

```bash
npx playwright test tests/ui/usecase2-form-upload.spec.js
```

### Use Case 3 – Learning Instance API (API)

```bash
npx playwright test tests/api/usecase3-learning-instance.spec.js
```

---

## .env.example

```bash
# === UI Login ===
AA_BASE_URL=https://community.cloud.automationanywhere.digital
AA_USERNAME=your-email-here
AA_PASSWORD=your-password-here

# Use Case 2 upload file
AA_UPLOAD_FILE=tests/fixtures/sample.pdf

# === API Login ===
AA_API_BASE=https://community.cloud.automationanywhere.digital
AA_API_PASSWORD=your-password-or-encrypted-password

# Endpoints
AA_API_LOGIN_PATH=/v2/authentication
AA_API_LI_CHECK_PATH=/cognitive/v3/learninginstances/checkavailability/
AA_API_LI_CREATE_PATH=/cognitive/v3/learninginstances
AA_API_LI_GET_PATH=/cognitive/v3/learninginstances/
```
