document.addEventListener('DOMContentLoaded', () => {

    /* ==============================
       Login Page Validation
       ============================== */
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const usernameInput = document.getElementById('username');
            const passwordInput = document.getElementById('password');
            const alertBox = document.getElementById('loginAlert');

            const username = usernameInput.value.trim();
            const password = passwordInput.value.trim();

            // Reset state
            alertBox.classList.add('d-none');
            alertBox.className = 'alert d-none'; // remove specific types

            // Validation
            if (!username || !password) {
                alertBox.textContent = 'Please enter both username and password.';
                alertBox.classList.remove('d-none');
                alertBox.classList.add('alert-danger');
                return;
            }

            // Simulate Login Success (Accept any non-empty credentials)
            alertBox.textContent = 'Login successful! Redirecting...';
            alertBox.classList.remove('d-none', 'alert-danger');
            alertBox.classList.add('alert-success');

            setTimeout(() => {
                window.location.href = 'transfer.html';
            }, 1000);
        });
    }

    /* ==============================
       Transfer Page Validation
       ============================== */
    const transferForm = document.getElementById('transferForm');
    if (transferForm) {
        transferForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const accountInput = document.getElementById('recipientAccount');
            const amountInput = document.getElementById('amount');
            const alertBox = document.getElementById('transferAlert');

            const account = accountInput.value.trim();
            const amount = parseFloat(amountInput.value);

            // Reset state
            alertBox.classList.add('d-none');
            alertBox.className = 'alert d-none';

            // 1. Validate Account Number (Exact 10 digits)
            const accountRegex = /^\d{10}$/;
            if (!accountRegex.test(account)) {
                alertBox.textContent = 'Recipient account number must be exactly 10 digits.';
                alertBox.classList.remove('d-none');
                alertBox.classList.add('alert-danger');
                return;
            }

            // 2. Validate Amount (> 0)
            if (isNaN(amount) || amount <= 0) {
                alertBox.textContent = 'Please enter a valid amount greater than 0.';
                alertBox.classList.remove('d-none');
                alertBox.classList.add('alert-danger');
                return;
            }

            // Success Logic
            // Add to Recent Transactions List (DOM Manipulation)
            const transactionList = document.getElementById('transactionList');
            const newTransactionItem = document.createElement('li');
            newTransactionItem.className = 'list-group-item px-0 py-3 border-bottom-0 d-flex justify-content-between align-items-center animate-fade-in';
            newTransactionItem.innerHTML = `
                <div class="d-flex align-items-center gap-3">
                    <div class="bg-danger bg-opacity-10 text-danger rounded-circle d-flex align-items-center justify-content-center" style="width: 32px; height: 32px;">
                        <i class="bi bi-arrow-up-short"></i>
                    </div>
                    <div>
                        <p class="mb-0 fw-bold small">To Account **${account.slice(-4)}</p>
                        <p class="mb-0 small text-muted" style="font-size: 0.75rem;">Just now</p>
                    </div>
                </div>
                <span class="fw-bold small">-$${amount.toFixed(2)}</span>
            `;

            // Insert at the top
            transactionList.insertBefore(newTransactionItem, transactionList.firstChild);

            // Show Success Message
            alertBox.textContent = `Successfully transferred $${amount.toFixed(2)} to account ${account}.`;
            alertBox.classList.remove('d-none', 'alert-danger');
            alertBox.classList.add('alert-success');

            // Reset form
            transferForm.reset();
        });
    }
});
