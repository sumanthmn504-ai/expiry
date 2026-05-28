// ==================== Global Variables ====================
let currentUser = null;
let products = [];
let bills = [];
let notifications = [];
let billItems = [];

// ==================== Initialization ====================
document.addEventListener('DOMContentLoaded', function() {
    loadTheme();
    checkLoginStatus();
    loadSettings();
    setupMobileResponsiveness();
    setInterval(checkExpiryNotifications, 3600000); // Check every hour
});

function setupMobileResponsiveness() {
    // Show menu toggle on mobile
    const updateMenuToggle = () => {
        const menuToggle = document.getElementById('menuToggle');
        if (window.innerWidth <= 768) {
            menuToggle.style.display = 'block';
        } else {
            menuToggle.style.display = 'none';
            document.querySelector('.sidebar').classList.remove('active');
        }
    };
    
    window.addEventListener('resize', updateMenuToggle);
    updateMenuToggle();
    
    // Close sidebar when clicking on a nav button
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                document.querySelector('.sidebar').classList.remove('active');
            }
        });
    });
}

function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
}
// ==================== Theme ====================

function toggleTheme() {

    document.body.classList.toggle('dark-theme');

    const isDark =
        document.body.classList.contains('dark-theme');

    localStorage.setItem(
        'theme',
        isDark ? 'dark' : 'light'
    );
}

function loadTheme() {

    const savedTheme =
        localStorage.getItem('theme');

    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
}
// ==================== Authentication Functions ====================
function switchAuth(type) {
    document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(type + 'Form').classList.add('active');
   if (element) {
    element.classList.add('active');
}
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        localStorage.setItem('lastLogin', new Date().toISOString());
        loadUserData();
        showMainApp();
        clearLoginForm();
    } else {
        showError('loginError', 'Invalid email or password');
    }
}

function handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirm').value;
    const phone = document.getElementById('registerPhone').value;
    
    if (password !== confirmPassword) {
        showError('registerError', 'Passwords do not match');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.find(u => u.email === email)) {
        showError('registerError', 'Email already registered');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password,
        phone: phone,
        registeredDate: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Auto login
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    loadUserData();
    showMainApp();
    clearRegisterForm();
}

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        currentUser = null;
        localStorage.removeItem('currentUser');
        products = [];
        bills = [];
        notifications = [];
        billItems = [];
        
        document.getElementById('mainApp').classList.add('hidden');
        document.getElementById('loginSection').classList.remove('hidden');
        clearLoginForm();
    }
}

function checkLoginStatus() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        loadUserData();
        showMainApp();
    }
}

function showMainApp() {
    document.getElementById('loginSection').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
    updateUserDisplay();
    showSection('dashboard');
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    errorElement.classList.add('show');
    setTimeout(() => errorElement.classList.remove('show'), 4000);
}

function updateUserDisplay() {
    document.getElementById('userDisplay').textContent = `Welcome, ${currentUser.name}`;
}

function clearLoginForm() {
    document.getElementById('loginForm').reset();
    document.getElementById('loginError').classList.remove('show');
}

function clearRegisterForm() {
    document.getElementById('registerForm').reset();
    document.getElementById('registerError').classList.remove('show');
}

// ==================== Data Management ====================
function loadUserData() {
    const userKey = `user_${currentUser.id}`;
    const userData = JSON.parse(localStorage.getItem(userKey)) || {};
    products = userData.products || [];
    bills = userData.bills || [];
    notifications = userData.notifications || [];
    updateDashboard();
    updateProductSelects();
    updateNotifications();
}

function saveUserData() {
    const userKey = `user_${currentUser.id}`;
    localStorage.setItem(userKey, JSON.stringify({
        products: products,
        bills: bills,
        notifications: notifications
    }));
}

// ==================== Section Navigation ====================
function showSection(sectionId, element) {

    document.querySelectorAll('.section')
        .forEach(section =>
            section.classList.remove('active'));

    document.querySelectorAll('.nav-btn')
        .forEach(btn =>
            btn.classList.remove('active'));

    document.getElementById(sectionId)
        .classList.add('active');

    if (element) {
        element.classList.add('active');
    }

    if (sectionId === 'dashboard') {
        updateDashboard();
    }
    else if (sectionId === 'products') {
        loadProductsTable();
    }
    else if (sectionId === 'stock') {
        loadStockStatus();
    }
    else if (sectionId === 'billing') {
        loadBillingProducts();
    }
    else if (sectionId === 'reports') {
        generateReports();
    }
}

// ==================== Dashboard ====================
function updateDashboard() {
    const today = new Date();
    const sevenDaysAhead = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    
    let totalProducts = products.length;
    let expiringItems = 0;
    let expiredItems = 0;
    let lowStockItems = 0;
    let minStockLevel = parseInt(localStorage.getItem('minStockLevel')) || 10;
    
    products.forEach(product => {
        const expiryDate = new Date(product.expiryDate);
        if (expiryDate < today) {
            expiredItems++;
        } else if (expiryDate <= sevenDaysAhead) {
            expiringItems++;
        }
        if (product.quantity < minStockLevel) {
            lowStockItems++;
        }
    });
    
    document.getElementById('totalProducts').textContent = totalProducts;
    document.getElementById('expiringItems').textContent = expiringItems;
    document.getElementById('expiredItems').textContent = expiredItems;
    document.getElementById('lowStockItems').textContent = lowStockItems;
    
    updateDashboardTable();
}

function updateDashboardTable() {
    const tbody = document.getElementById('dashboardTable');
    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6">No products added yet</td></tr>';
        return;
    }
    
    tbody.innerHTML = products.slice(0, 10).map(product => {
        const daysLeft = calculateDaysLeft(product.expiryDate);
        let status = getProductStatus(product.expiryDate);
        return `
            <tr>
                <td>${product.sku}</td>
                <td>${product.name}</td>
                <td>${product.quantity}</td>
                <td>${formatDate(product.expiryDate)}</td>
                <td>${daysLeft}</td>
                <td><span class="status-badge status-${status.toLowerCase()}">${status}</span></td>
            </tr>
        `;
    }).join('');
}

// ==================== Products Management ====================
function showAddProductForm() {
    const form = document.getElementById('productForm');
    form.classList.add('active');
    form.style.display = 'block';
    document.getElementById('formTitle').textContent = 'Add Product';
    
    // Reset form fields
    document.getElementById('productSKU').value = '';
    document.getElementById('productName').value = '';
    document.getElementById('productCategory').value = '';
    document.getElementById('productCostPrice').value = '';
    document.getElementById('productSellingPrice').value = '';
    document.getElementById('productQuantity').value = '';
    document.getElementById('productMfgDate').value = '';
    document.getElementById('productExpiryDate').value = '';
    document.getElementById('productBatch').value = '';
    document.getElementById('productSupplier').value = '';
    
    // Scroll to form
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    // Focus on first input
    document.getElementById('productName').focus();
    
    document.getElementById('productForm').onsubmit = function(e) {
        handleSaveProduct(e);
    };
}

function hideAddProductForm() {
    const form = document.getElementById('productForm');
    form.classList.remove('active');
    form.style.display = 'none';
    document.getElementById('productForm').reset();
}

function handleSaveProduct(event) {
    event.preventDefault();
    
    const product = {
        id: Date.now(),
        sku: document.getElementById('productSKU').value,
        name: document.getElementById('productName').value,
        category: document.getElementById('productCategory').value,
        costPrice: parseFloat(document.getElementById('productCostPrice').value),
        sellingPrice: parseFloat(document.getElementById('productSellingPrice').value),
        quantity: parseInt(document.getElementById('productQuantity').value),
        mfgDate: document.getElementById('productMfgDate').value,
        expiryDate: document.getElementById('productExpiryDate').value,
        batch: document.getElementById('productBatch').value,
        supplier: document.getElementById('productSupplier').value,
        createdDate: new Date().toISOString(),
        stockHistory: []
    };
    
    products.push(product);
    saveUserData();
    hideAddProductForm();
    loadProductsTable();
    updateProductSelects();
    addNotification(`Product "${product.name}" added successfully!`, 'info');
}

function loadProductsTable() {
    const tbody = document.getElementById('productsTable');
    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="10">No products added yet</td></tr>';
        return;
    }
    
    tbody.innerHTML = products.map(product => {
        const daysLeft = calculateDaysLeft(product.expiryDate);
        const status = getProductStatus(product.expiryDate);
        const profit = ((product.sellingPrice - product.costPrice) / product.costPrice * 100).toFixed(2);
        
        return `
            <tr>
                <td>${product.sku}</td>
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td>₹${product.costPrice.toFixed(2)}</td>
                <td>₹${product.sellingPrice.toFixed(2)}</td>
                <td>${product.quantity}</td>
                <td>${formatDate(product.expiryDate)}</td>
                <td>${daysLeft}</td>
                <td><span class="status-badge status-${status.toLowerCase()}">${status}</span></td>
                <td>
                    <button class="action-btn edit-btn" onclick="editProduct(${product.id})">Edit</button>
                    <button class="action-btn delete-btn" onclick="deleteProduct(${product.id})">Delete</button>
                </td>
            </tr>
        `;
    }).join('');
}

function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        document.getElementById('productSKU').value = product.sku;
        document.getElementById('productName').value = product.name;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productCostPrice').value = product.costPrice;
        document.getElementById('productSellingPrice').value = product.sellingPrice;
        document.getElementById('productQuantity').value = product.quantity;
        document.getElementById('productMfgDate').value = product.mfgDate;
        document.getElementById('productExpiryDate').value = product.expiryDate;
        document.getElementById('productBatch').value = product.batch;
        document.getElementById('productSupplier').value = product.supplier;
        
        document.getElementById('productForm').classList.add('active');
        document.getElementById('formTitle').textContent = 'Edit Product';
        
        document.getElementById('productForm').onsubmit = function(e) {
            e.preventDefault();
            products = products.filter(p => p.id !== productId);
            handleSaveProduct(e);
        };
    }
}

function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        products = products.filter(p => p.id !== productId);
        saveUserData();
        loadProductsTable();
        updateProductSelects();
        addNotification('Product deleted successfully!', 'info');
    }
}

function handleCSVUpload(event) {

    const file = event.target.files[0];

    if (!file) {
        alert("Please select CSV file");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {

        const csv = e.target.result;

        const rows =
            csv.trim().split(/\r?\n/);

        let importCount = 0;

        for (let i = 1; i < rows.length; i++) {

            const cols = rows[i].split(',');

            if (cols.length < 8) continue;

            const product = {

                id: Date.now() + i,

                sku: cols[0]?.trim(),

                name: cols[1]?.trim(),

                category: cols[2]?.trim(),

                costPrice:
                    parseFloat(cols[3]) || 0,

                sellingPrice:
                    parseFloat(cols[4]) || 0,

                quantity:
                    parseInt(cols[5]) || 0,

                mfgDate:
                    cols[6]?.trim(),

                expiryDate:
                    cols[7]?.trim(),

                batch:
                    cols[8]?.trim() || '',

                supplier:
                    cols[9]?.trim() || '',

                createdDate:
                    new Date().toISOString(),

                stockHistory: []
            };

            if (!product.name || !product.sku)
                continue;

            products.push(product);

            importCount++;
        }

        saveUserData();

        loadProductsTable();

        updateProductSelects();

        updateDashboard();

        alert(importCount +
            " products imported successfully!");
    };

    reader.readAsText(file);
}
function updateProductSelects() {
    // Update all product select dropdowns
    const selects = ['stockProductSelect', 'stockUpdateProduct', 'billProductSelect'];
    selects.forEach(selectId => {
        const select = document.getElementById(selectId);
        select.innerHTML = '<option value="">-- Select Product --</option>' + 
            products.map(p => `<option value="${p.id}" data-product='${JSON.stringify(p)}'>${p.sku} - ${p.name}</option>`).join('');
    });
}

// ==================== Stock Management ====================
function showStockUpdateForm() {
    const form = document.getElementById('stockUpdateForm');
    form.classList.add('active');
    form.style.display = 'block';
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function hideStockUpdateForm() {
    const form = document.getElementById('stockUpdateForm');
    form.classList.remove('active');
    form.style.display = 'none';
    document.getElementById('stockUpdateForm').reset();
}

function loadProductStock() {
    const productId = parseInt(document.getElementById('stockProductSelect').value);
    if (productId) {
        const product = products.find(p => p.id === productId);
        if (product) {
            // Display product details
            console.log(product);
        }
    }
}

function loadStockDetails() {
    const productId = parseInt(document.getElementById('stockUpdateProduct').value);
    if (productId) {
        const product = products.find(p => p.id === productId);
        if (product) {
            document.getElementById('currentQty').value = product.quantity;
        }
    }
}

function updateQuantityLabel() {
    const action = document.getElementById('stockAction').value;
    const label = document.getElementById('quantityLabel');
    
    if (action === 'add') {
        label.textContent = 'Quantity to Add*';
    } else if (action === 'remove') {
        label.textContent = 'Quantity to Remove*';
    } else if (action === 'adjust') {
        label.textContent = 'New Quantity*';
    }
}

function handleStockUpdate(event) {
    event.preventDefault();
    
    const productId = parseInt(document.getElementById('stockUpdateProduct').value);
    const action = document.getElementById('stockAction').value;
    const quantity = parseInt(document.getElementById('updateQuantity').value);
    const reason = document.getElementById('stockReason').value;
    
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    let oldQty = product.quantity;
    
    if (action === 'add') {
        product.quantity += quantity;
    } else if (action === 'remove') {
        product.quantity = Math.max(0, product.quantity - quantity);
    } else if (action === 'adjust') {
        product.quantity = quantity;
    }
    
    product.stockHistory = product.stockHistory || [];
    product.stockHistory.push({
        date: new Date().toISOString(),
        action: action,
        oldQty: oldQty,
        newQty: product.quantity,
        change: product.quantity - oldQty,
        reason: reason
    });
    
    saveUserData();
    hideStockUpdateForm();
    loadStockStatus();
    updateDashboard();
    addNotification(`Stock updated for "${product.name}" - New Quantity: ${product.quantity}`, 'info');
}

function loadStockStatus() {
    const tbody = document.getElementById('stockTable');
    const minStockLevel = parseInt(localStorage.getItem('minStockLevel')) || 10;
    
    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9">No products added yet</td></tr>';
        return;
    }
    
    tbody.innerHTML = products.map(product => {
        const daysLeft = calculateDaysLeft(product.expiryDate);
        const expiryDiscount = parseInt(localStorage.getItem('expiryDiscount')) || 20;
        let marginTip = '';
        
        if (daysLeft <= 7 && daysLeft > 0) {
            marginTip = `🔔 Suggest ${expiryDiscount}% discount to clear stock`;
        } else if (daysLeft <= 0) {
            marginTip = '❌ EXPIRED - Block from billing';
        }
        
        const status = product.quantity < minStockLevel ? 'Low Stock' : 'Normal';
        const statusClass = product.quantity < minStockLevel ? 'warning' : 'good';
        
        return `
            <tr>
                <td>${product.sku}</td>
                <td>${product.name}</td>
                <td>${product.quantity}</td>
                <td>${minStockLevel}</td>
                <td>${formatDate(product.expiryDate)}</td>
                <td>${daysLeft}</td>
                <td>${marginTip}</td>
                <td><span class="status-badge status-${statusClass}">${status}</span></td>
                <td><button class="action-btn view-btn" onclick="viewStockHistory(${product.id})">History</button></td>
            </tr>
        `;
    }).join('');
}

function viewStockHistory(productId) {
    const product = products.find(p => p.id === productId);
    if (product && product.stockHistory) {
        alert(`Stock History for ${product.name}:\n\n` + 
              product.stockHistory.map(h => 
                `${new Date(h.date).toLocaleDateString()} - ${h.action}: ${h.oldQty} → ${h.newQty} (${h.reason})`
              ).join('\n'));
    }
}

// ==================== Billing System ====================
function loadBillingProducts() {
    updateProductSelects();
    loadRecentBills();
}

function searchBillingProducts() {
    const search = document.getElementById('billSearchInput').value.toLowerCase();
    const resultsDiv = document.getElementById('billSearchResults');
    
    if (!search) {
        resultsDiv.innerHTML = '';
        return;
    }
    
    const results = products.filter(p => {
        const daysLeft = calculateDaysLeft(p.expiryDate);
        if (daysLeft < 0) return false; // Don't show expired items
        return p.sku.toLowerCase().includes(search) || p.name.toLowerCase().includes(search);
    });
    
    resultsDiv.innerHTML = results.map(p => `
        <div class="search-result-item" onclick="addItemToBillFromSearch('${p.id}', event)">
            <strong>${p.sku}</strong> - ${p.name} (Stock: ${p.quantity})<br>
            <small>₹${p.sellingPrice.toFixed(2)} | Exp: ${formatDate(p.expiryDate)}</small>
        </div>
    `).join('');
}

function addItemToBillFromSearch(productId, event) {
    event.stopPropagation();
    const product = products.find(p => p.id === parseInt(productId));
    if (product) {
        addItemToBill(product.id, 1);
        document.getElementById('billSearchInput').value = '';
        document.getElementById('billSearchResults').innerHTML = '';
    }
}

function addItemToBill(productId = null, qty = 1) {
    if (!productId) {
        productId = document.getElementById('billProductSelect').value;
    }
    
    if (!productId) return;
    
    const product = products.find(p => p.id === parseInt(productId));
    if (!product) return;
    
    // Check if product is expired
    const daysLeft = calculateDaysLeft(product.expiryDate);
    if (daysLeft < 0) {
        alert('❌ This product has expired and cannot be sold!');
        return;
    }
    
    // Calculate discount for expiring items
    let discount = 0;
    if (daysLeft <= 7 && daysLeft > 0) {
        discount = parseInt(localStorage.getItem('expiryDiscount')) || 20;
    }
    
    // Check if item already in bill
    const existingItem = billItems.find(item => item.productId === parseInt(productId));
    if (existingItem) {
        existingItem.quantity += qty;
    } else {
        billItems.push({
            productId: parseInt(productId),
            name: product.name,
            sellingPrice: product.sellingPrice,
            quantity: qty,
            discount: discount,
            daysLeft: daysLeft
        });
    }
    
    updateBillPreview();
    document.getElementById('billProductSelect').value = '';
}

function removeItemFromBill(index) {
    billItems.splice(index, 1);
    updateBillPreview();
}

function updateBillPreview() {
    const tbody = document.getElementById('billItems');
    
    if (billItems.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6">No items added</td></tr>';
        document.getElementById('billSubtotal').textContent = '₹0.00';
        document.getElementById('billTotalDiscount').textContent = '₹0.00';
        document.getElementById('billTax').textContent = '₹0.00';
        document.getElementById('billGrandTotal').textContent = '₹0.00';
        return;
    }
    
    let subtotal = 0;
    let totalDiscount = 0;
    
    tbody.innerHTML = billItems.map((item, index) => {
        const itemTotal = item.sellingPrice * item.quantity;
        const discountAmount = (itemTotal * item.discount) / 100;
        const finalAmount = itemTotal - discountAmount;
        
        subtotal += itemTotal;
        totalDiscount += discountAmount;
        
        return `
            <tr>
                <td>${item.name}</td>
                <td>₹${item.sellingPrice.toFixed(2)}</td>
                <td><input type="number" value="${item.quantity}" min="1" onchange="updateItemQty(${index}, this.value)" style="width: 50px;"></td>
                <td>${item.discount}%</td>
                <td>₹${finalAmount.toFixed(2)}</td>
                <td><button class="delete-btn" onclick="removeItemFromBill(${index})">Remove</button></td>
            </tr>
        `;
    }).join('');
    
    const taxRate = parseInt(localStorage.getItem('taxRate')) || 18;
    const taxableAmount = subtotal - totalDiscount;
    const tax = (taxableAmount * taxRate) / 100;
    const grandTotal = taxableAmount + tax;
    
    document.getElementById('billSubtotal').textContent = '₹' + subtotal.toFixed(2);
    document.getElementById('billTotalDiscount').textContent = '₹' + totalDiscount.toFixed(2);
    document.getElementById('billTax').textContent = '₹' + tax.toFixed(2);
    document.getElementById('billGrandTotal').textContent = '₹' + grandTotal.toFixed(2);
}

function updateItemQty(index, newQty) {
    billItems[index].quantity = parseInt(newQty) || 1;
    updateBillPreview();
}

function clearBill() {
    if (confirm('Are you sure you want to clear this bill?')) {
        billItems = [];
        updateBillPreview();
    }
}

function completeBill() {
    if (billItems.length === 0) {
        alert('Please add items to the bill');
        return;
    }
    
    const taxRate = parseInt(localStorage.getItem('taxRate')) || 18;
    let subtotal = 0;
    let totalDiscount = 0;
    
    billItems.forEach(item => {
        const itemTotal = item.sellingPrice * item.quantity;
        const discountAmount = (itemTotal * item.discount) / 100;
        subtotal += itemTotal;
        totalDiscount += discountAmount;
        
        // Update product quantity
        const product = products.find(p => p.id === item.productId);
        if (product) {
            product.quantity -= item.quantity;
        }
    });
    
    const taxableAmount = subtotal - totalDiscount;
    const tax = (taxableAmount * taxRate) / 100;
    const grandTotal = taxableAmount + tax;
    
    const bill = {
        id: bills.length + 1,
        billNumber: `BILL-${Date.now()}`,
        date: new Date().toISOString(),
        items: [...billItems],
        subtotal: subtotal,
        discount: totalDiscount,
        tax: tax,
        grandTotal: grandTotal
    };
    
    bills.push(bill);
    saveUserData();
    
    alert(`Bill #${bill.billNumber} completed!\nTotal: ₹${grandTotal.toFixed(2)}`);
    billItems = [];
    updateBillPreview();
    loadRecentBills();
    updateDashboard();
}

function loadRecentBills() {
    const tbody = document.getElementById('recentBillsTable');
    if (bills.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5">No bills created yet</td></tr>';
        return;
    }
    
    tbody.innerHTML = bills.slice(-10).reverse().map(bill => `
        <tr>
            <td>${bill.billNumber}</td>
            <td>${formatDate(bill.date)}</td>
            <td>${bill.items.length}</td>
            <td>₹${bill.grandTotal.toFixed(2)}</td>
            <td><button class="view-btn action-btn" onclick="viewBillDetails(${bill.id})">View</button></td>
        </tr>
    `).join('');
}

function viewBillDetails(billId) {
    const bill = bills.find(b => b.id === billId);
    if (bill) {
        let details = `BILL #${bill.billNumber}\nDate: ${formatDate(bill.date)}\n\nItems:\n`;
        bill.items.forEach(item => {
            details += `${item.name} x${item.quantity} @ ₹${item.sellingPrice} = ₹${(item.sellingPrice * item.quantity).toFixed(2)}\n`;
        });
        details += `\nSubtotal: ₹${bill.subtotal.toFixed(2)}\nDiscount: ₹${bill.discount.toFixed(2)}\nTax: ₹${bill.tax.toFixed(2)}\nGrand Total: ₹${bill.grandTotal.toFixed(2)}`;
        alert(details);
    }
}

// ==================== Reports & Analytics ====================
function generateReports() {
    const today = new Date();
    let expiredCount = 0;
    let expiringSoonCount = 0;
    let goodStockCount = 0;
    let expiredValue = 0;
    let expiringSoonValue = 0;
    let goodStockValue = 0;
    
    const sevenDaysAhead = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    
    products.forEach(product => {
        const expiryDate = new Date(product.expiryDate);
        const itemValue = product.costPrice * product.quantity;
        
        if (expiryDate < today) {
            expiredCount++;
            expiredValue += itemValue;
        } else if (expiryDate <= sevenDaysAhead) {
            expiringSoonCount++;
            expiringSoonValue += itemValue;
        } else {
            goodStockCount++;
            goodStockValue += itemValue;
        }
    });
    
    document.getElementById('reportExpired').textContent = expiredCount;
    document.getElementById('reportExpiredValue').textContent = '₹' + expiredValue.toFixed(2);
    document.getElementById('reportExpiringSoon').textContent = expiringSoonCount;
    document.getElementById('reportExpiringSoonValue').textContent = '₹' + expiringSoonValue.toFixed(2);
    document.getElementById('reportGoodStock').textContent = goodStockCount;
    document.getElementById('reportGoodStockValue').textContent = '₹' + goodStockValue.toFixed(2);
    
    // Sales Analysis
    let totalSales = bills.reduce((sum, bill) => sum + bill.grandTotal, 0);
    let totalBills = bills.length;
    let totalDiscounts = bills.reduce((sum, bill) => sum + bill.discount, 0);
    let expiredLoss = expiredCount * 0; // Products already expired, total loss
    
    products.forEach(product => {
        const daysLeft = calculateDaysLeft(product.expiryDate);
        if (daysLeft < 0) {
            expiredLoss += (product.costPrice * product.quantity);
        }
    });
    
    document.getElementById('reportTotalSales').textContent = '₹' + totalSales.toFixed(2);
    document.getElementById('reportTotalBills').textContent = totalBills;
    document.getElementById('reportTotalDiscounts').textContent = '₹' + totalDiscounts.toFixed(2);
    document.getElementById('reportExpiredLoss').textContent = '₹' + expiredLoss.toFixed(2);
}

// ==================== Notifications ====================
function addNotification(message, type = 'info') {
    const notification = {
        id: Date.now(),
        message: message,
        type: type,
        date: new Date().toISOString(),
        read: false
    };
    
    notifications.unshift(notification);
    if (notifications.length > 100) {
        notifications.pop();
    }
    
    saveUserData();
    updateNotifications();
}

function updateNotifications() {
    const unreadCount = notifications.filter(n => !n.read).length;
    document.getElementById('notificationCount').textContent = unreadCount;
    
    const notificationsDiv = document.getElementById('notificationsList');
    notificationsDiv.innerHTML = notifications.slice(0, 10).map(n => `
        <div class="notification-item ${n.type}">
            <strong>${n.type.toUpperCase()}:</strong> ${n.message}
            <br><small>${formatDate(n.date)}</small>
        </div>
    `).join('');
}

function toggleNotifications() {
    document.getElementById('notificationsPanel').classList.toggle('hidden');
    notifications.forEach(n => n.read = true);
    updateNotifications();
}

function checkExpiryNotifications() {
    const today = new Date();
    const sevenDaysAhead = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    
    products.forEach(product => {
        const expiryDate = new Date(product.expiryDate);
        
        if (expiryDate < today) {
            addNotification(`⚠️ Product "${product.name}" (${product.sku}) has EXPIRED!`, 'danger');
        } else if (expiryDate <= sevenDaysAhead) {
            const daysLeft = calculateDaysLeft(product.expiryDate);
            addNotification(`🔔 Product "${product.name}" expiring in ${daysLeft} days. Consider discount!`, 'warning');
        }
    });
}

// ==================== Settings ====================
function loadSettings() {
    const settings = JSON.parse(localStorage.getItem('appSettings')) || {};
    document.getElementById('minStockLevel').value = settings.minStockLevel || 10;
    document.getElementById('taxRate').value = settings.taxRate || 18;
    document.getElementById('expiryDiscount').value = settings.expiryDiscount || 20;
    document.getElementById('notifyExpiry').checked = settings.notifyExpiry !== false;
    document.getElementById('notifyExpired').checked = settings.notifyExpired !== false;
    document.getElementById('notifyLowStock').checked = settings.notifyLowStock !== false;
}

function saveSettings() {
    const settings = {
        minStockLevel: parseInt(document.getElementById('minStockLevel').value),
        taxRate: parseFloat(document.getElementById('taxRate').value),
        expiryDiscount: parseFloat(document.getElementById('expiryDiscount').value),
        notifyExpiry: document.getElementById('notifyExpiry').checked,
        notifyExpired: document.getElementById('notifyExpired').checked,
        notifyLowStock: document.getElementById('notifyLowStock').checked
    };
    
    localStorage.setItem('appSettings', JSON.stringify(settings));
    localStorage.setItem('minStockLevel', settings.minStockLevel);
    localStorage.setItem('taxRate', settings.taxRate);
    localStorage.setItem('expiryDiscount', settings.expiryDiscount);
    
    alert('Settings saved successfully!');
}

// ==================== Utility Functions ====================
function calculateDaysLeft(expiryDate) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const expiry = new Date(expiryDate);
    expiry.setHours(0, 0, 0, 0);
    const daysLeft = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
    return daysLeft;
}

function getProductStatus(expiryDate) {
    const daysLeft = calculateDaysLeft(expiryDate);
    if (daysLeft < 0) return 'Expired';
    if (daysLeft <= 7) return 'Expiring Soon';
    if (daysLeft <= 30) return 'Caution';
    return 'Good';
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Handle page visibility to refresh data
document.addEventListener('visibilitychange', function() {
    if (!document.hidden && currentUser) {
        loadUserData();
        checkExpiryNotifications();
    }
});
