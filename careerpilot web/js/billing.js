/**
 * Career Pilot - Premium Membership & Billing Module Javascript Logic
 */

// Core Seed Billing Schema
const DEFAULT_BILLING_DATA = {
    tier: "free", // "free" | "pro"
    billingCycle: "monthly", // "monthly" | "quarterly" | "annual"
    autoRenew: true,
    nextBillingDate: "",
    paymentMethod: "", // e.g. "Visa ending in 4111", "UPI (user@upi)"
    promoCodeApplied: "", // e.g. "CAREER20"
    billingAddress: {
        name: "John Doe",
        email: "john.doe@university.edu",
        gst: "",
        address: "123 Campus Lane, San Francisco, CA"
    },
    invoices: [
        { id: "INV-2026-8092", date: "2026-05-15", amount: "$0.00", method: "System Free Tier", status: "Paid", type: "Registration" }
    ]
};

// Active Billing State
let billingData = JSON.parse(localStorage.getItem('premium_membership') || 'null');
if (!billingData) {
    billingData = DEFAULT_BILLING_DATA;
    localStorage.setItem('premium_membership', JSON.stringify(billingData));
}

let activePaymentTab = "card"; // "card" | "upi" | "netbank" | "wallet"
let selectedUpgradePlan = "monthly"; // "monthly" | "quarterly" | "annual"
let activePromoDiscount = 0; // percentage, e.g. 20 for 20% off

document.addEventListener('DOMContentLoaded', () => {
    initBillingModule();
});

function initBillingModule() {
    // Check if billing panels exist
    const wrapper = document.getElementById('panel-billing');
    if (!wrapper) return;

    // Renders active views
    renderBillingDashboard();
}

// Global Billing Dashboard Renderer
function renderBillingDashboard() {
    const isPro = (billingData.tier === 'pro');

    const activeView = document.getElementById('billing-active-subscription-details');
    const catalogView = document.getElementById('billing-upgrade-catalog-details');

    if (isPro) {
        if (activeView) activeView.style.display = 'block';
        if (catalogView) catalogView.style.display = 'none';

        // Load active plan details
        document.getElementById('billing-active-tier-label').textContent = "Premium Professional";
        
        const cycleLabels = { monthly: "Monthly Billing Plan", quarterly: "Quarterly Billing Plan", annual: "Annual Billing Plan" };
        document.getElementById('billing-active-cycle-label').textContent = cycleLabels[billingData.billingCycle];

        document.getElementById('billing-active-method-label').textContent = billingData.paymentMethod || "Saved Payment Method";
        document.getElementById('billing-active-renew-date').textContent = billingData.nextBillingDate || "N/A";
        
        const renewToggle = document.getElementById('billing-active-renew-toggle');
        if (renewToggle) renewToggle.checked = billingData.autoRenew;

        // Load billing address onto inputs
        document.getElementById('billing-detail-name').value = billingData.billingAddress.name;
        document.getElementById('billing-detail-email').value = billingData.billingAddress.email;
        document.getElementById('billing-detail-gst').value = billingData.billingAddress.gst;
        document.getElementById('billing-detail-address').value = billingData.billingAddress.address;
    } else {
        if (activeView) activeView.style.display = 'none';
        if (catalogView) catalogView.style.display = 'block';

        // Set default toggle active state
        setUpgradeBillingCycle(billingData.billingCycle);
    }

    // Render Invoices Table
    renderInvoicesTable();
}

// Plan switchers (Monthly vs Quarterly vs Annual)
function setUpgradeBillingCycle(cycle) {
    selectedUpgradePlan = cycle;
    billingData.billingCycle = cycle;
    localStorage.setItem('premium_membership', JSON.stringify(billingData));

    document.querySelectorAll('.billing-switch-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    const activeBtn = document.getElementById(`btn-billing-cycle-${cycle}`);
    if (activeBtn) activeBtn.classList.add('active');

    // Update Pro Price Cards dynamically based on cycle
    const priceText = document.getElementById('catalog-pro-price-tag');
    const periodText = document.getElementById('catalog-pro-period');
    
    if (cycle === 'monthly') {
        if (priceText) priceText.innerHTML = "$19 <span>/ month</span>";
        if (periodText) periodText.textContent = "Billed Monthly";
    } else if (cycle === 'quarterly') {
        if (priceText) priceText.innerHTML = "$49 <span>/ quarter</span>";
        if (periodText) periodText.textContent = "Billed quarterly (Save 15%)";
    } else if (cycle === 'annual') {
        if (priceText) priceText.innerHTML = "$149 <span>/ year</span>";
        if (periodText) periodText.textContent = "Billed annually (Save 35%)";
    }
}

// ==========================================
// CHECKOUT & PAYMENT SYSTEM
// ==========================================
function openPaymentCheckoutModal() {
    const modal = document.getElementById('billing-payment-checkout-modal');
    if (!modal) return;

    modal.style.display = 'flex';
    activePaymentTab = "card";
    switchPaymentMethodTab("card");

    // Reset checkout fields
    document.getElementById('checkout-promo-code').value = '';
    document.getElementById('checkout-promo-success-row').style.display = 'none';
    activePromoDiscount = 0;
    updateCheckoutCalculations();
}

function closePaymentCheckoutModal() {
    const modal = document.getElementById('billing-payment-checkout-modal');
    if (modal) modal.style.display = 'none';
}

function switchPaymentMethodTab(tabName) {
    activePaymentTab = tabName;
    document.querySelectorAll('.payment-tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    const activeBtn = document.getElementById(`btn-payment-tab-${tabName}`);
    if (activeBtn) activeBtn.classList.add('active');

    document.querySelectorAll('.payment-method-panel').forEach(panel => {
        panel.classList.remove('active');
    });
    
    const activePanel = document.getElementById(`payment-panel-${tabName}`);
    if (activePanel) activePanel.classList.add('active');
}

function applyCheckoutPromoCode() {
    const code = document.getElementById('checkout-promo-code').value.toUpperCase().trim();
    const successRow = document.getElementById('checkout-promo-success-row');

    if (code === "CAREER20") {
        activePromoDiscount = 20; // 20% discount
        billingData.promoCodeApplied = code;
        successRow.style.display = 'flex';
        successRow.querySelector('span').textContent = "Promo Code 'CAREER20' applied! 20% Discount unlocked.";
        updateCheckoutCalculations();
    } else {
        alert("Invalid promo code. Please check spelling or expiration.");
        successRow.style.display = 'none';
        activePromoDiscount = 0;
        updateCheckoutCalculations();
    }
}

function updateCheckoutCalculations() {
    const priceMap = { monthly: 19, quarterly: 49, annual: 149 };
    const original = priceMap[selectedUpgradePlan];
    
    const discount = Math.round(original * (activePromoDiscount / 100) * 100) / 100;
    const finalSum = original - discount;

    document.getElementById('checkout-calc-original').textContent = `$${original.toFixed(2)}`;
    document.getElementById('checkout-calc-discount').textContent = `-$${discount.toFixed(2)}`;
    document.getElementById('checkout-calc-total').textContent = `$${finalSum.toFixed(2)}`;
}

// Payment simulation workflow
function processSubscriptionPayment() {
    const payBtn = document.getElementById('checkout-submit-pay-btn');
    if (!payBtn) return;

    // Validate based on active tab
    if (activePaymentTab === 'card') {
        const number = document.getElementById('pay-card-number').value.trim();
        const exp = document.getElementById('pay-card-expiry').value.trim();
        const cvv = document.getElementById('pay-card-cvv').value.trim();
        if (!number || !exp || !cvv) {
            alert("Please fill out all Credit/Debit Card input fields.");
            return;
        }
        billingData.paymentMethod = `Visa ending in ${number.slice(-4) || '4111'}`;
    } else if (activePaymentTab === 'upi') {
        const upiId = document.getElementById('pay-upi-id').value.trim();
        if (!upiId || !upiId.includes('@')) {
            alert("Please enter a valid UPI ID (e.g., username@okaxis).");
            return;
        }
        billingData.paymentMethod = `UPI ID: ${upiId}`;
    } else if (activePaymentTab === 'netbank') {
        const bank = document.getElementById('pay-bank-select').value;
        billingData.paymentMethod = `${bank} Net Banking`;
    } else {
        billingData.paymentMethod = "Connected Digital Wallet";
    }

    // Capture billing name/address inputs if provided in checkout
    const checkoutGst = document.getElementById('checkout-gst-input').value.trim();
    if (checkoutGst) {
        billingData.billingAddress.gst = checkoutGst;
    }

    // Trigger loading spinner
    payBtn.disabled = true;
    payBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Processing Secure Payment...`;

    setTimeout(() => {
        // Complete Payment
        billingData.tier = "pro";
        
        // Calculate dates
        const today = new Date();
        let renewDate = new Date();
        if (selectedUpgradePlan === 'monthly') renewDate.setMonth(today.getMonth() + 1);
        else if (selectedUpgradePlan === 'quarterly') renewDate.setMonth(today.getMonth() + 3);
        else if (selectedUpgradePlan === 'annual') renewDate.setFullYear(today.getFullYear() + 1);

        billingData.nextBillingDate = renewDate.toISOString().split('T')[0];

        // Calc final sum
        const priceMap = { monthly: 19, quarterly: 49, annual: 149 };
        const discount = priceMap[selectedUpgradePlan] * (activePromoDiscount / 100);
        const finalAmt = priceMap[selectedUpgradePlan] - discount;

        // Append invoice
        const invId = `INV-2026-${Math.floor(Math.random() * 9000) + 1000}`;
        const newInvoice = {
            id: invId,
            date: today.toISOString().split('T')[0],
            amount: `$${finalAmt.toFixed(2)}`,
            method: billingData.paymentMethod,
            status: "Paid",
            type: `${selectedUpgradePlan.toUpperCase()} Premium Renewal`
        };
        billingData.invoices.unshift(newInvoice);

        localStorage.setItem('premium_membership', JSON.stringify(billingData));

        // Restore button state
        payBtn.disabled = false;
        payBtn.textContent = "Subscribe & Pay";

        // Refresh visual layout
        closePaymentCheckoutModal();
        renderBillingDashboard();
        alert("Congratulations! Your secure payment was approved and Premium Professional has been unlocked.");
    }, 1500);
}

// ==========================================
// SUBSCRIPTION MANAGEMENT
// ==========================================
function toggleSubscriptionAutoRenew() {
    const isChecked = document.getElementById('billing-active-renew-toggle').checked;
    billingData.autoRenew = isChecked;
    localStorage.setItem('premium_membership', JSON.stringify(billingData));
    
    const text = isChecked ? "Auto-renew enabled." : "Auto-renew disabled. Subscription will revert to Free on expiry.";
    alert(text);
}

function saveBillingAddressDetails() {
    billingData.billingAddress.name = document.getElementById('billing-detail-name').value.trim();
    billingData.billingAddress.email = document.getElementById('billing-detail-email').value.trim();
    billingData.billingAddress.gst = document.getElementById('billing-detail-gst').value.trim();
    billingData.billingAddress.address = document.getElementById('billing-detail-address').value.trim();

    localStorage.setItem('premium_membership', JSON.stringify(billingData));
    alert("Billing Address and GST details updated successfully.");
}

function cancelSubscriptionMembership() {
    if (confirm("Are you sure you want to cancel your Premium Professional membership? You will lose access to unlimited AI mock interviews, ATS resume diagnostics, and dynamic roadmaps immediately.")) {
        billingData.tier = "free";
        billingData.autoRenew = false;
        billingData.nextBillingDate = "";
        
        // Add refund/cancel info invoice
        const today = new Date().toISOString().split('T')[0];
        billingData.invoices.unshift({
            id: `INV-2026-${Math.floor(Math.random() * 9000) + 1000}`,
            date: today,
            amount: "$0.00",
            method: "Cancelation System",
            status: "Paid",
            type: "Premium Subscription Cancelation"
        });

        localStorage.setItem('premium_membership', JSON.stringify(billingData));
        renderBillingDashboard();
        alert("Your Premium Membership has been canceled and account settings restored to Free Starter tier.");
    }
}

// ==========================================
// INVOICES & BILLING HISTORY LOGS
// ==========================================
function renderInvoicesTable() {
    const tbody = document.getElementById('billing-invoices-log-body');
    if (!tbody) return;

    tbody.innerHTML = '';
    if (billingData.invoices.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--text-muted); font-style:italic;">No invoices found.</td></tr>`;
        return;
    }

    billingData.invoices.forEach(inv => {
        const tr = document.createElement('tr');
        
        let statusClass = "status-paid";
        if (inv.status === 'Pending') statusClass = "status-pending";
        if (inv.status === 'Failed') statusClass = "status-failed";

        tr.innerHTML = `
            <td style="font-weight:700; color:var(--text-primary);">${escapeHtml(inv.id)}</td>
            <td>${inv.date}</td>
            <td>${escapeHtml(inv.type)}</td>
            <td>${escapeHtml(inv.method)}</td>
            <td><strong style="color:var(--text-primary);">${escapeHtml(inv.amount)}</strong></td>
            <td><span class="invoice-status-pill ${statusClass}">${inv.status}</span></td>
            <td style="text-align:right;">
                <button class="btn btn-outline" style="padding:0.25rem 0.5rem; font-size:0.7rem;" onclick="downloadInvoiceSim('${inv.id}', '${inv.amount}')">
                    <i class="fa-solid fa-download"></i> PDF
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function downloadInvoiceSim(id, amount) {
    alert(`Simulating PDF Invoice receipt generation for record ${id}. Transaction total: ${amount} (Tax & GST included). File download triggered in browser background.`);
}

function escapeHtml(text) {
    if (!text) return '';
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
