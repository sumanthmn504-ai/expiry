# 🏪 Smart Expiry Detection - Stock Management System

A comprehensive single-site inventory and billing management system designed for retail businesses to track product expiry dates, manage stock, process billing, and prevent sale of expired items.

## ✨ Key Features

### 1. **Authentication System**
- User registration and login
- Secure email-based authentication
- Separate data per user
- Session management

### 2. **Product Management**
- Add products with detailed information (name, SKU, category, prices, expiry dates)
- Edit and delete products
- Import products from CSV file
- Track batch numbers and suppliers
- View manufacturing and expiry dates

### 3. **Stock Management**
- Real-time stock tracking
- Add/remove/adjust stock quantities
- Stock history with timestamps
- Low stock alerts
- Automatic notifications for items expiring soon

### 4. **Inventory Alerts & Notifications**
- **Expiry Alerts**: Notifications when items are 7 days away from expiry
- **Expired Items**: Automatic alerts for expired products
- **Low Stock Alerts**: Warning when stock falls below minimum level
- **Blocking Expired Items**: Expired products cannot be added to bills (blocked from sale)

### 5. **Smart Billing System**
- POS-style billing interface
- Search products by SKU or name
- Automatic discount calculation for items expiring soon (configurable %)
- Tax calculation (configurable rate)
- Real-time bill preview
- Prevention of expired product sales
- Recent bills tracking

### 6. **Smart Discount & Margin Tips**
- Automatic calculation of suggested discounts for items nearing expiry
- Margin analysis on expiring items
- Visual indicators for products requiring discounts
- Suggestions to prevent losses from unsold expired stock

### 7. **Reports & Analytics**
- Expiry status reports (expired, expiring soon, good stock)
- Sales analysis
- Stock valuation
- Discount and loss tracking
- Date range filtering for reports

### 8. **Settings & Configuration**
- Minimum stock level
- Tax rate configuration
- Discount percentage for expiring items
- Notification preferences
- Save and manage business-specific settings

## 🚀 Getting Started

### System Requirements
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No backend server required (uses browser local storage)
- Works offline once loaded

### Installation & Setup

1. **Extract Files**
   - Place all files in a web directory:
     - `index.html` (main application)
     - `styles.css` (styling)
     - `app.js` (functionality)

2. **Open in Browser**
   - Simply open `index.html` in your web browser
   - No installation or build process needed

3. **First Run**
   - Click "Register" to create a business account
   - Enter business name, email, password, and phone
   - Login with your credentials
   - You're ready to start!

## 📝 User Guide

### Dashboard
- **Overview of your inventory status**
- View total products, expiring items, expired items, and low stock items
- Quick glance at recent products
- Status indicators for inventory health

### Adding Products

#### Method 1: Manual Entry
1. Go to "Products" section
2. Click "+ Add Product"
3. Fill in product details:
   - Product name and SKU/ID
   - Category
   - Cost and selling prices
   - Initial quantity
   - Manufacturing and expiry dates
   - Batch number and supplier
4. Click "Save Product"

#### Method 2: CSV Import
1. Prepare CSV file with columns:
   ```
   SKU,Name,Category,CostPrice,SellingPrice,Quantity,MfgDate,ExpiryDate,Batch,Supplier
   ```
2. Go to "Products"
3. Click "📁 Import from CSV"
4. Select your CSV file
5. Products will be imported automatically

### Stock Management
1. Go to "Stock Management"
2. Select action: Add Stock, Remove Stock, or Adjust Stock
3. Enter quantity and reason
4. Click "Update Stock"
5. Track all stock changes in history

### Billing & Sales
1. Go to "Billing" section
2. **Search method**: Type product SKU/name or select from dropdown
3. System automatically checks:
   - Product availability
   - Expiry status
   - **Blocks expired products** ❌
   - Calculates applicable discounts for expiring items
4. Adjust quantities as needed
5. Review bill preview with:
   - Subtotal
   - Discounts (automatically applied for expiring items)
   - Tax (18% by default, configurable)
   - Grand Total
6. Click "Complete Bill" to process

### Expiry Management

#### Smart Alerts
- **7-14 days before expiry**: Yellow warning with discount suggestion
- **Expired (0 days or less)**: Red alert, item blocked from billing
- **Good stock**: Green indicator

#### Discount Suggestions
When an item has 7 days or less to expiry:
- System automatically suggests discount (default 20%)
- Discount is automatically applied during billing
- Helps prevent losses from unsold expired stock

#### Preventing Expired Sales
- Expired products **cannot be added to bills**
- System shows: "❌ This product has expired and cannot be sold!"
- Forces proper inventory rotation

### Reports & Analytics
1. Go to "Reports" section
2. View expiry status (expired, expiring soon, good stock)
3. See sales analysis, discounts, and losses
4. Generate reports for specific date ranges

### Settings
1. Go to "Settings"
2. Configure:
   - **Minimum Stock Level**: Alert threshold (default: 10 units)
   - **Tax Rate**: Applied to all bills (default: 18%)
   - **Discount for Expiring Items**: Auto-discount % (default: 20%)
   - **Notification Preferences**: Enable/disable alerts
3. Click "Save Settings"

## 🔐 Data Storage

### Local Storage
- **Data Persistence**: All data saved in browser's local storage
- **No Cloud Required**: Works completely offline
- **User Isolation**: Each user's data is separate
- **Backups**: Recommended to export data regularly

### Data Structure
```javascript
{
  users: [
    {
      id: timestamp,
      name: "Business Name",
      email: "email@example.com",
      password: "encrypted",
      phone: "phone",
      registeredDate: "ISO date"
    }
  ],
  user_{userId}: {
    products: [...],
    bills: [...],
    notifications: [...]
  },
  appSettings: {
    minStockLevel: 10,
    taxRate: 18,
    expiryDiscount: 20
  }
}
```

## 📊 Sample CSV Format

```csv
SKU,Name,Category,CostPrice,SellingPrice,Quantity,MfgDate,ExpiryDate,Batch,Supplier
MILK001,Dairy Milk,Milk,25.00,35.00,50,2026-01-01,2026-06-01,BATCH001,Supplier A
BREAD001,White Bread,Bakery,15.00,25.00,30,2026-05-20,2026-05-27,LOT001,Local Bakery
JUICE001,Orange Juice,Beverages,40.00,60.00,25,2026-01-15,2026-12-31,JOB001,Supplier B
```

## 🎨 Color Scheme & Status Indicators

| Status | Color | Days Left |
|--------|-------|-----------|
| Good | Green | 30+ days |
| Caution | Yellow | 8-30 days |
| Expiring Soon | Orange | 1-7 days |
| Expired | Red | 0 or less |

## ⚙️ Advanced Features

### Smart Notifications
- Real-time expiry tracking
- Automatic alerts every hour
- Badge counter showing unread notifications
- Read/unread tracking

### Stock History Tracking
- Complete audit trail of all stock movements
- Timestamps for every change
- Reason/notes for each adjustment
- View history for any product

### Multi-Product Billing
- Add multiple products to single bill
- Adjust quantities in real-time
- View individual and total discounts
- Tax calculation per bill

### Business Analytics
- Total sales tracking
- Number of bills processed
- Total discounts given
- Financial impact of expired items
- Inventory valuation

## 🔧 Troubleshooting

### Data Not Saving?
- Check browser's local storage settings
- Ensure JavaScript is enabled
- Clear browser cache and try again

### Product Not Appearing in Billing?
- Check if product is expired
- Verify product quantity > 0
- Ensure product exists in products list

### Lost Data?
- Local storage persists across sessions
- Clear browser cache = clear data
- Always export important data
- No automatic backup in current version

## 📱 Browser Compatibility
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Future Enhancements

Potential features for future versions:
- Cloud backup and sync
- Multi-location inventory
- Customer management
- Vendor management
- Advanced reporting with graphs
- Email notifications
- Mobile app
- Barcode/QR code scanning
- Invoice printing
- Payment gateway integration

## 📞 Support & Tips

### Best Practices
1. **Regular Updates**: Keep product information current
2. **Stock Checks**: Verify physical stock matches system
3. **Backup Data**: Export important data regularly
4. **Settings Review**: Adjust discount % based on product types
5. **Monitor Expiry**: Check dashboard daily for alerts

### Tips to Prevent Losses
- Set realistic expiry discounts (20-40% recommended)
- Review "Expiring Soon" items daily
- Use CSV import for bulk product additions
- Set minimum stock level appropriately
- Check reports weekly for trends

## 📄 License
Smart Expiry Detection System - Inventory Management

---

**Version 1.0** | **Last Updated: May 28, 2026**

For issues or suggestions, please provide feedback to improve the system!
