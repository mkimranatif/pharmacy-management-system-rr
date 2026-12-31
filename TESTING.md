# Testing Guide - Pharmacy Management System MVP

## Manual Testing Checklist

### Authentication
- [ ] Login with admin account
- [ ] Login with pharmacist account
- [ ] Invalid credentials show error
- [ ] Logout clears session
- [ ] Navigating to protected pages without login redirects to login

### Inventory Management (Admin Only)
- [ ] Add new medicine with all fields
- [ ] Search medicines by name
- [ ] Search medicines by SKU
- [ ] Add batch/stock with expiry date
- [ ] View all medicines in table
- [ ] See low stock warnings
- [ ] See expiring soon alerts
- [ ] Adjust inventory quantities

### Point of Sale (Pharmacist)
- [ ] Search medicines in real-time
- [ ] Search shows available batches
- [ ] Cannot add expired medicine
- [ ] Add medicine to cart
- [ ] Adjust cart quantities
- [ ] Remove items from cart
- [ ] Apply fixed discount
- [ ] Apply percentage discount
- [ ] Select payment method
- [ ] Complete checkout
- [ ] Receipt number generated

### Admin Dashboard
- [ ] View sales by period (today, week, month)
- [ ] Sales metrics display correctly
- [ ] Top selling medicines chart shows data
- [ ] Profit calculations are accurate
- [ ] User management shows staff
- [ ] Can enable/disable users

### Pharmacist Features
- [ ] Access medicine search page
- [ ] Cannot access inventory management
- [ ] Cannot access reports
- [ ] Cannot access user management
- [ ] Can access POS
- [ ] Can access medicine search

## Test Scenarios

### Scenario 1: Complete Sale Flow
1. Login as pharmacist
2. Search for "Amoxicillin"
3. Click batch
4. Set quantity to 3
5. Search for "Paracetamol"
6. Click batch
7. Set quantity to 2
8. Apply 10% discount
9. Select "Cash" payment
10. Click "Complete Sale"
11. Verify receipt number generated

### Scenario 2: Inventory Management
1. Login as admin
2. Go to Inventory
3. Add new medicine:
   - SKU: TEST-100
   - Name: Test Medicine
   - Price: $5.00
4. Go to Stock In tab
5. Add batch for new medicine
6. Set expiry date
7. Verify appears in medicine list

### Scenario 3: Expired Medicine Handling
1. As pharmacist, search medicine
2. Find batch with expiry date < today
3. Attempt to add to cart
4. Verify error prevents sale
5. Cannot checkout with expired items

### Scenario 4: Low Stock Alert
1. Login as admin
2. Go to Inventory
3. Add medicine with reorder level: 50
4. Add batch with only 30 units
5. Verify "Low Stock" badge shows

### Scenario 5: Sales Reporting
1. Complete multiple sales as pharmacist
2. Login as admin
3. Go to Sales Reports
4. View today's sales
5. Verify metrics calculate correctly
6. Switch to "Last 7 Days"
7. Verify chart updates

## Edge Cases to Test

- [ ] Search with special characters
- [ ] Very large quantities (999)
- [ ] Very high prices ($9999.99)
- [ ] Discount larger than subtotal
- [ ] Add same item twice (should increase qty)
- [ ] Delete all items from cart
- [ ] Session timeout after 7 days
- [ ] Concurrent sales transactions
- [ ] Database connection loss

## Performance Testing

### Load Testing
Use Apache Bench or Artillery:

```bash
# Test login endpoint
ab -n 100 -c 10 http://localhost:3000/api/auth/login

# Test search endpoint
ab -n 100 -c 10 http://localhost:3000/api/medicines/search?q=test
```

### Response Time Targets
- Login: < 500ms
- Search: < 300ms
- Add to cart: < 200ms
- Checkout: < 1000ms
- Reports: < 2000ms

## Browser Compatibility

Test on:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Chrome
- [ ] Mobile Safari

## Accessibility Testing

- [ ] Tab through all forms
- [ ] Screen reader friendly labels
- [ ] Color contrast sufficient
- [ ] Keyboard shortcuts work
- [ ] Focus indicators visible

## Data Validation Testing

### Form Inputs
- [ ] Required fields show error when empty
- [ ] Email validation works
- [ ] Price fields only accept numbers
- [ ] Date fields accept valid dates only
- [ ] SKU uniqueness enforced
- [ ] Batch number uniqueness enforced

## Security Testing

- [ ] SQL injection attempts blocked
- [ ] XSS attempts blocked
- [ ] CSRF tokens validated
- [ ] JWT tokens properly validated
- [ ] Unauthorized users cannot access data
- [ ] Admin endpoints reject pharmacist requests

## Sign-Off

**Tested By:** ________________
**Date:** ________________
**Notes:** 

All tests passed: [ ] Yes [ ] No

Issues Found:
1. 
2. 
3.
