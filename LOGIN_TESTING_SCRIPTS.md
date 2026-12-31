# Login Page - Testing & Validation Scripts

## Quick Test Scenarios

### Test 1: Successful Admin Login
**Steps:**
1. Navigate to `/auth/login`
2. Enter email: `admin@pharmacy.local`
3. Enter password: `password`
4. Click "Sign In"
5. Verify redirect to `/dashboard`
6. Check browser console for `[v0] Demo account found, logging in: admin@pharmacy.local`

**Expected Result:** ✅ User logged in as ADMIN, dashboard loads with admin features

---

### Test 2: Successful Pharmacist Login
**Steps:**
1. Navigate to `/auth/login`
2. Enter email: `pharmacist@pharmacy.local`
3. Enter password: `password`
4. Click "Sign In"
5. Verify redirect to `/dashboard`

**Expected Result:** ✅ User logged in as PHARMACIST, dashboard loads with pharmacist features

---

### Test 3: Invalid Email Format
**Steps:**
1. Navigate to `/auth/login`
2. Enter invalid email: `notanemail`
3. Leave password empty
4. Observe error message under email field

**Expected Result:** ✅ Error: "Please enter a valid email address" displayed

---

### Test 4: Empty Fields Validation
**Steps:**
1. Navigate to `/auth/login`
2. Click "Sign In" without entering anything
3. Observe error messages

**Expected Result:** ✅ Errors displayed: "Email is required" and "Password is required"

---

### Test 5: Wrong Credentials
**Steps:**
1. Navigate to `/auth/login`
2. Enter email: `admin@pharmacy.local`
3. Enter password: `wrongpassword`
4. Click "Sign In"
5. Observe error message and attempt counter

**Expected Result:** ✅ Error: "Invalid email or password. (1/5 attempts)"

---

### Test 6: Account Lockout After 5 Failed Attempts
**Steps:**
1. Navigate to `/auth/login`
2. Enter correct email: `admin@pharmacy.local`
3. Enter wrong password 5 times
4. On 6th attempt, observe lockout

**Expected Result:** ✅ Error: "Account temporarily locked..." and button disabled

---

### Test 7: Password Visibility Toggle
**Steps:**
1. Navigate to `/auth/login`
2. Enter password: `password`
3. Click Eye icon button
4. Verify password is visible
5. Click again to hide

**Expected Result:** ✅ Password visibility toggles smoothly

---

### Test 8: Sign Up New Account
**Steps:**
1. Navigate to `/auth/login`
2. Click "Sign up" link
3. Fill all fields:
   - Full Name: `John Doe`
   - Pharmacy: `Test Pharmacy`
   - Role: `Admin`
   - Email: `test@pharmacy.local`
   - Password: `testpass123`
   - Confirm: `testpass123`
4. Click "Sign Up"
5. Should redirect to login after 2 seconds

**Expected Result:** ✅ Account created, can login with new credentials

---

### Test 9: Existing Email on Signup
**Steps:**
1. Navigate to `/auth/signup`
2. Use email: `admin@pharmacy.local` (already exists)
3. Fill other fields
4. Click "Sign Up"

**Expected Result:** ✅ Error: "Email already registered"

---

### Test 10: Browser Storage Persistence
**Steps:**
1. Login successfully as admin
2. Check localStorage in DevTools:
   ```javascript
   localStorage.getItem("user")
   // Should return: {"email":"admin@pharmacy.local","role":"ADMIN"}
   ```
3. Refresh page
4. Should stay logged in

**Expected Result:** ✅ User remains logged in after page refresh

---

## JavaScript Console Test Commands

Run these in browser DevTools Console to manually test:

### Check Login Status
```javascript
JSON.parse(localStorage.getItem("user"))
// Should return user object or null
```

### Check Registered Users
```javascript
JSON.parse(localStorage.getItem("users"))
// Should return array of registered users
```

### Simulate Failed Login
```javascript
// Manually set user to null to test "not authenticated" state
localStorage.removeItem("user")
// Refresh page - should redirect to login
```

### Simulate Account Data
```javascript
// Add test user to localStorage
localStorage.setItem("users", JSON.stringify([
  {
    email: "test@example.com",
    password: "test123",
    fullName: "Test User",
    pharmacy: "Test Pharmacy",
    role: "PHARMACIST"
  }
]))
```

### Clear All Auth Data
```javascript
localStorage.removeItem("user")
localStorage.removeItem("users")
location.reload()
```

### Manually Login (for testing)
```javascript
localStorage.setItem("user", JSON.stringify({
  email: "admin@pharmacy.local",
  role: "ADMIN"
}))
location.href = "/dashboard"
```

---

## Accessibility Testing

### Screen Reader Testing (NVDA/JAWS)
- [ ] Form labels read correctly
- [ ] Error messages announced
- [ ] Button states announced (disabled, loading)
- [ ] Links read with proper context

### Keyboard Navigation
- [ ] Tab through form fields in order: Email → Password → Button
- [ ] Shift+Tab goes backward
- [ ] Enter submits form from any field
- [ ] Space activates password toggle button

### ARIA Attributes
- [ ] `aria-invalid` set on invalid fields
- [ ] `aria-describedby` links fields to error messages
- [ ] `aria-label` on icon buttons
- [ ] `role="alert"` on error messages

---

## Performance Testing

### Load Time Benchmark
```javascript
// Run in DevTools Console
console.time("Login Page")
// Navigate to /auth/login
// Check console when page loads
console.timeEnd("Login Page")
// Target: < 1000ms
```

### Form Submission Time
```javascript
// Run in DevTools Console
console.time("Login Submit")
// Enter credentials and submit
console.timeEnd("Login Submit")
// Target: < 100ms
```

### Memory Usage
- Check DevTools Memory tab
- Take heap snapshot before and after login
- Should be < 5MB difference

---

## Mobile Testing Checklist

### iOS (Safari)
- [ ] Keyboard hides after submission
- [ ] Touch targets are minimum 44px
- [ ] Password autofill works
- [ ] Email autofill works
- [ ] No horizontal scrolling
- [ ] Viewport meta tag applied

### Android (Chrome)
- [ ] Touch targets minimum 48px
- [ ] Swipe-to-back doesn't bypass auth
- [ ] Soft keyboard displays correctly
- [ ] Form scrolls above keyboard
- [ ] No layout jank or flashing

### Tablet (iPad/Android)
- [ ] Form centered on large screens
- [ ] Card max-width (448px) enforced
- [ ] Touch targets adequate
- [ ] All features accessible

---

## Cross-Browser Testing Matrix

### Desktop Browsers
```
Chrome 120+
├─ Form validation ✓
├─ localStorage ✓
├─ Router navigation ✓
└─ UI rendering ✓

Firefox 121+
├─ Form validation ✓
├─ localStorage ✓
├─ Router navigation ✓
└─ UI rendering ✓

Safari 17+
├─ Form validation ✓
├─ localStorage ✓
├─ Router navigation ✓
└─ UI rendering ✓

Edge 120+
├─ Form validation ✓
├─ localStorage ✓
├─ Router navigation ✓
└─ UI rendering ✓
```

---

## Error Recovery Testing

### Test: Clear localStorage, Try Login
```javascript
localStorage.clear()
// Try login with admin credentials
// Should work fine - credentials are hardcoded
```

### Test: Corrupted localStorage Data
```javascript
localStorage.setItem("user", "invalid json")
// Reload page
// Should error gracefully and show login form
```

### Test: Very Long Passwords
```javascript
// Try password with 1000+ characters
// Should handle without crashing
```

### Test: Special Characters in Email
```javascript
// Try email: test+tag@example.com
// Should validate correctly
```

---

## Network Conditions Testing

### Slow 3G
- [ ] Form displays quickly
- [ ] Buttons remain responsive
- [ ] No timeout errors

### Offline Mode
- [ ] Page loads (cached)
- [ ] localStorage works
- [ ] Redirect happens

---

## Security Testing

### SQL Injection
```
Email: admin@pharmacy.local' OR '1'='1
// Should fail - no backend to inject into
```

### XSS Prevention
```
Email: <script>alert('xss')</script>@test.com
// Should fail validation - not valid email format
```

### localStorage Manipulation
```javascript
// Try to inject malicious code in localStorage
localStorage.setItem("user", '{"email":"test","role":"ADMIN"}')
location.reload()
// Should validate data before using
```

---

## Reports & Logging

### Expected Console Output for Successful Login
```
[v0] Demo account found, logging in: admin@pharmacy.local
[v0] User already logged in, redirecting to dashboard
```

### Expected Console Output for Failed Login
```
[v0] Login attempt with email: admin@pharmacy.local
[v0] Login failed - invalid credentials. Attempt: 1
```

### Expected Console Output for Signup
```
[v0] User account created successfully
[v0] Redirecting to login page
```

---

## Automated Testing (Manual Checks)

Create these test user accounts for repeated testing:

```javascript
// Setup test accounts
localStorage.setItem("users", JSON.stringify([
  {
    email: "test1@pharmacy.local",
    password: "password123",
    fullName: "Test User 1",
    pharmacy: "Test Pharmacy 1",
    role: "ADMIN"
  },
  {
    email: "test2@pharmacy.local",
    password: "password123",
    fullName: "Test User 2",
    pharmacy: "Test Pharmacy 2",
    role: "PHARMACIST"
  }
]))
```

Then test login with each account.
