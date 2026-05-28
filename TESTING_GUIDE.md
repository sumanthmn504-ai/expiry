# 🧪 Feature Testing Guide

Test all features of Smart Expiry Detection in order. Each test takes 2-5 minutes.

---

## 🔐 Test 1: Authentication (2 minutes)

### Register a New User
1. Open `index.html` in browser
2. Click "Register" tab
3. Fill form:
   - Business Name: `My Store`
   - Email: `test@mystore.com`
   - Password: `password123`
   - Confirm: `password123`
   - Phone: `9876543210`
4. Click "Register"
5. ✅ Expected: Dashboard appears, "Welcome, My Store" shown

### Login
1. Click "Logout" (top right)
2. Fill login with same email/password
3. Click "Login"
4. ✅ Expected: Dashboard appears again

---

## 📦 Test 2: Add Products Manually (3 minutes)

### Single Product Entry
1. Click "Products" in sidebar
2. Click "+ Add Product"
3. Fill form:
   ```
   Product Name: Premium Milk
   Product ID: MILK-P01
   Category: Dairy
   Cost Price: ₹20
   Selling Price: ₹30
   Initial Quantity: 50
   Mfg Date: 01-05-2026
   Expiry Date: 15-06-2026
   Batch: LOT-001
   Supplier: Local Dairy
   ```
4. Click "Save Product"
5. ✅ Expected: Product appears in table below

### Add More Products
Repeat above for 2-3 more products (use different dates)

---

## 📥 Test 3: CSV Import (2 minutes)

### Bulk Import
1. Go to "Products"
2. Look for "📁 Import from CSV"
3. Click to select file
4. Choose `sample_products.csv`
5. ✅ Expected: 30 products imported, notification shows count

---

## 📊 Test 4: Dashboard (1 minute)

### Check Statistics
1. Click "Dashboard"
2. Verify cards show:
   - Total Products: Should show count
   - Items Expiring Soon: Should update based on dates
   - Expired Items: Should show 0 (for new dates)
   - Low Stock Items: Should calculate
3. ✅ Expected: All numbers update correctly

---

## 📈 Test 5: Stock Management (3 minutes)

### Add Stock
1. Click "Stock Management"
2. Click "Update Stock"
3. Fill form:
   - Product: `Dairy Milk` (from CSV)
   - Action: `Add Stock`
   - Quantity: `20`
   - Reason: `Replenishment order`
4. Click "Update Stock"
5. ✅ Expected: "Stock updated" notification, quantity increases

### Remove Stock
1. Fill form:
   - Action: `Remove Stock`
   - Quantity: `5`
   - Reason: `Damaged units`
2. Click "Update Stock"
3. ✅ Expected: Quantity decreases

### Adjust Stock
1. Fill form:
   - Action: `Adjust Stock`
   - Quantity: `40`
   - Reason: `Physical inventory count`
2. ✅ Expected: Quantity becomes 40 exactly

### View Stock History
1. Find product in table
2. Click "History" button
3. ✅ Expected: Popup shows all changes with dates/reasons

---

## 💳 Test 6: Billing System - Normal Product (3 minutes)

### Create a Bill
1. Click "Billing"
2. In "Add Items to Bill", search: `Apple`
3. Click on result or select from dropdown
4. ✅ Expected: Item appears in bill preview

### Adjust Quantity
1. In bill table, change quantity: `2`
2. ✅ Expected: Total updates, tax recalculated

### Remove Item
1. Click "Remove" button on item
2. ✅ Expected: Item removed, totals reset

### Complete Bill
1. Add 2-3 items
2. Click "Complete Bill"
3. ✅ Expected: Alert shows bill number and total
4. Bill appears in "Recent Bills" table

---

## ⏰ Test 7: Expiry Detection & Blocking (4 minutes)

### Create Product Expiring Today
1. Go to "Products"
2. Add product:
   ```
   Name: Expired Milk
   SKU: EXP-001
   Expiry: TODAY (use today's date)
   Other fields: use any values
   ```

### Try to Bill Expired Item
1. Go to "Billing"
2. Search for "Expired Milk"
3. ❌ Expected: No results shown
4. Try to manually select it
5. ❌ Expected: Error alert "This product has expired..."

### Check Stock Status
1. Go to "Stock Management"
2. ✅ Expected: Expired item shows "EXPIRED" in status
3. ✅ Expected: Shows "❌ EXPIRED - Block from billing"

---

## 🎯 Test 8: Smart Discount on Expiring Items (3 minutes)

### Create Product Expiring in 5 Days
1. Go to "Products"
2. Add product:
   ```
   Name: Soon Expiry Juice
   SKU: JUICE-X
   Expiry: 5 days from today
   Cost Price: ₹40
   Selling Price: ₹60
   Quantity: 30
   ```

### Verify Auto-Discount
1. Go to "Billing"
2. Add "Soon Expiry Juice" to bill
3. ✅ Expected: Item shows in bill
4. Check discount column: ✅ Expected: Shows "20%" (or configured %)
5. Check final amount: ✅ Expected: Discounted from ₹60

### Check Stock Status Tip
1. Go to "Stock Management"
2. Find the product
3. ✅ Expected: Shows "🔔 Suggest 20% discount to clear stock"

---

## 🔔 Test 9: Notifications (3 minutes)

### Trigger Expiry Alert
1. Go to "Products"
2. Add product expiring tomorrow or in 3 days
3. Wait 2 seconds OR manually trigger check
4. Click bell 🔔 (top right)
5. ✅ Expected: Notification shows warning about expiry

### Check Notification Panel
1. Click bell icon
2. ✅ Expected: Panel opens showing notifications
3. ✅ Expected: Badge count decreases when read

### Test Multiple Alerts
1. Create 3-4 products expiring soon
2. Check bell icon
3. ✅ Expected: Badge shows count

---

## 📋 Test 10: Reports & Analytics (2 minutes)

### Generate Report
1. Click "Reports & Analytics"
2. Leave dates default
3. Click "Generate Report"
4. ✅ Expected: Shows:
   - Expiry Status (count and value)
   - Sales Analysis (totals from bills)
   - Discounts given
   - Loss from expired items

---

## ⚙️ Test 11: Settings (2 minutes)

### Change Tax Rate
1. Click "Settings"
2. Change Tax Rate to: `5`
3. Click "Save Settings"
4. ✅ Expected: "Settings saved" confirmation

### Verify Tax Applied
1. Go to "Billing"
2. Create a bill
3. ✅ Expected: Tax shows 5% (or new rate)

### Change Min Stock Level
1. Go to "Settings"
2. Change Min Stock Level to: `5`
3. Save

### Verify Low Stock
1. Go to "Stock Management"
2. ✅ Expected: Different items now show "Low Stock"

### Change Expiry Discount
1. Go to "Settings"
2. Change to: `30`
3. Save

### Verify Discount
1. Create bill with expiring item
2. ✅ Expected: Shows 30% discount

---

## 🔍 Test 12: Search & Filter (2 minutes)

### Product Search in Billing
1. Go to "Billing"
2. In search box, type: `bread`
3. ✅ Expected: Shows all bread products
4. Type: `SKU-001`
5. ✅ Expected: Shows matching product

### Advanced Search
1. Search partial text: `mil`
2. ✅ Expected: Shows Milk, Caramel Milk, etc.

---

## 📊 Test 13: Data Persistence (2 minutes)

### Close and Reopen
1. Add a new product
2. Close browser tab
3. Reopen `index.html`
4. ✅ Expected: Still logged in as same user
5. ✅ Expected: All products still there

### Logout and Reopen
1. Click "Logout"
2. Close browser
3. Reopen page
4. ✅ Expected: Login page shows (data persisted)
5. Login again
6. ✅ Expected: All data intact

---

## 🎨 Test 14: UI Responsiveness (2 minutes)

### Desktop View
1. Open on desktop browser (1024px+)
2. ✅ Expected: Sidebar visible, content full width

### Tablet View
1. Resize to 768px
2. ✅ Expected: Layout adjusts, still usable

### Mobile View
1. Resize to 480px or use phone
2. ✅ Expected: Everything stacks vertically, still clickable
3. All buttons easily tappable

---

## 🧮 Test 15: Math Accuracy (2 minutes)

### Bill Calculation
1. Create bill:
   - Item 1: ₹100 x2 = ₹200
   - Item 2: ₹50 x1 = ₹50
   - Subtotal: ₹250
   - Discount (20% on item 1): ₹40
   - Taxable: ₹210
   - Tax (18%): ₹37.80
   - Total: ₹247.80

2. ✅ Verify all calculations exact

### Stock Calculation
1. Add 50 units
2. Remove 10 units
3. Adjust to 20 units
4. ✅ Expected: Final quantity is 20

---

## ✅ Final Checklist

Print this and check off as you test:

```
Authentication:
  ☐ Register new user
  ☐ Login works
  ☐ Logout works
  ☐ Persistent login on refresh

Products:
  ☐ Add product manually
  ☐ Edit product
  ☐ Delete product
  ☐ Import CSV (30 products)

Stock:
  ☐ Add stock
  ☐ Remove stock
  ☐ Adjust stock
  ☐ View history

Billing:
  ☐ Add product to bill
  ☐ Adjust quantity
  ☐ Remove item
  ☐ Complete bill
  ☐ View recent bills

Expiry Features:
  ☐ Expired items blocked
  ☐ Auto-discount for expiring items
  ☐ Notifications appear
  ☐ Stock status shows tips

Reports:
  ☐ Generate report
  ☐ Show expiry status
  ☐ Show sales analysis

Settings:
  ☐ Change tax rate
  ☐ Change min stock
  ☐ Change expiry discount
  ☐ Save successfully

Data:
  ☐ Data persists on refresh
  ☐ Data persists after logout
  ☐ No data loss

UI:
  ☐ Desktop view works
  ☐ Tablet view responsive
  ☐ Mobile view usable

Math:
  ☐ Bill calculations accurate
  ☐ Stock calculations correct
  ☐ Discounts applied properly
```

---

## 🎯 Expected Results Summary

| Test | Status |
|------|--------|
| Register/Login | ✅ Works immediately |
| Add Products | ✅ Updates instantly |
| CSV Import | ✅ Imports 30 products in <1 sec |
| Dashboard Stats | ✅ All numbers accurate |
| Stock Updates | ✅ Quantities change correctly |
| Billing | ✅ Bills process accurately |
| Expiry Blocking | ✅ Expired items prevented from sale |
| Auto-Discount | ✅ Applied for expiring items |
| Notifications | ✅ Show alerts correctly |
| Reports | ✅ Display accurate analytics |
| Settings | ✅ Apply immediately |
| Data Persistence | ✅ Survives refresh/logout |
| Responsiveness | ✅ Works all screen sizes |
| Calculations | ✅ Math 100% accurate |

---

## 🐛 Reporting Issues

If any test fails:
1. Check browser console (F12 → Console)
2. Look for red errors
3. Clear browser cache and try again
4. Try in different browser
5. Check local storage isn't full

---

**All tests complete?** 🎉

Your Smart Expiry Detection system is fully functional and ready for production use!

---

**Test Date**: ________________
**Tester**: ________________
**Status**: ________________
