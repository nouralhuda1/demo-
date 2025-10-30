
/*
    ========================================
    Streamlined Portal Logic (`scripts.js`)
    Focuses on critical validation and Admin table rendering.
    ========================================
*/

// --- Global Data Mockup (Essential for Admin Table) ---
let mockRequests = [
    { id: 1, name: "Alice Johnson (S00123)", event: "Academic Seminar", date: "Oct 25, 2025, 10:00 AM", status: "Pending" },
    { id: 2, name: "Bob Williams (S00124)", event: "Chess Tournament", date: "Sep 05, 2025, 4:00 PM", status: "Approved" },
    { id: 3, name: "Charlie Brown (S00125)", event: "Hall C Booking", date: "Nov 01, 2025, 6:00 PM", status: "Pending" },
];

// ============================================
// PART 1: ACCOUNT REGISTRATION VALIDATION (02_student_register.html)
// ============================================

/**
 * Handles form submission with concise validation.
 */
function handleRegistration(event) {
    event.preventDefault();

    const form = document.getElementById('registrationForm');
    const emailInput = document.getElementById('inputEmail');
    const passInput = document.getElementById('inputPassword');
    const confirmInput = document.getElementById('inputConfirmPassword');
    const messageDiv = document.getElementById('register-message');

    // Reset previous state
    form.classList.remove('was-validated');
    messageDiv.innerHTML = '';
    
    // Check 1: Passwords Match (Teacher Requirement)
    if (passInput.value !== confirmInput.value) {
        confirmInput.classList.add('is-invalid');
        messageDiv.innerHTML = '<div class="alert alert-danger" role="alert">Error: Passwords do not match!</div>';
        return; // Stop execution
    } else {
        confirmInput.classList.remove('is-invalid');
    }

    // Check 2: Simple Email Format (Teacher Requirement)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value)) {
        emailInput.classList.add('is-invalid');
        form.classList.add('was-validated');
        messageDiv.innerHTML = '<div class="alert alert-danger" role="alert">Please enter a valid email address.</div>';
        return;
    } else {
        emailInput.classList.remove('is-invalid');
    }

    // If validation passed:
    messageDiv.innerHTML = '<div class="alert alert-success" role="alert">Registration successful! Redirecting...</div>';
    setTimeout(() => {
        window.location.href = '05_login.html';
    }, 1500);
}


// ============================================
// PART 2: ADMIN DASHBOARD LOGIC (04_admin_dashboard.html)
// ============================================

/**
 * Renders data into the Admin table. Simplified for now.
 */
function renderAdminTable() {
    const tableBody = document.getElementById('adminTableBody');
    if (!tableBody) return; 

    tableBody.innerHTML = '';
    let pendingCount = 0;

    mockRequests.forEach(request => {
        if (request.status === 'Pending') pendingCount++;

        const statusClass = request.status === 'Pending' ? 'text-warning fw-bold' : 
                            request.status === 'Approved' ? 'text-success fw-bold' : 
                            'text-danger fw-bold';
                            
        const actionsHtml = request.status === 'Pending' ? 
            `<button onclick="approveRequest(${request.id})" class="btn btn-sm btn-success me-2">Approve</button>
             <button onclick="cancelRequest(${request.id})" class="btn btn-sm btn-danger">Cancel</button>` : 
            `<span class="text-white-50 small">Actioned</span>`;

        tableBody.insertAdjacentHTML('beforeend', `
            <tr>
                <td>${request.name}</td>
                <td>${request.event}</td>
                <td>${request.date}</td>
                <td><span class="${statusClass}">${request.status}</span></td>
                <td>${actionsHtml}</td>
            </tr>
        `);
    });

    // Update pending count display
    const requestCount = document.getElementById('request-count');
    if (requestCount) requestCount.textContent = pendingCount;
}

/**
 * Admin Action: Approves a request.
 */
function approveRequest(requestId) {
    const request = mockRequests.find(r => r.id === requestId);
    if (request) {
        request.status = 'Approved';
        renderAdminTable();
    }
}

/**
 * Admin Action: Cancels a request.
 */
function cancelRequest(requestId) {
    const request = mockRequests.find(r => r.id === requestId);
    if (request) {
        request.status = 'Cancelled';
        renderAdminTable();
    }
}


// ============================================
// PART 3: Initialization
// ============================================

window.onload = function() {
    // 1. Attach Registration Handler
    const regForm = document.getElementById('registrationForm');
    if (regForm) {
        regForm.addEventListener('submit', handleRegistration);
    }
    
    // 2. Initialize Admin Table
    if (document.getElementById('adminTableBody')) {
        renderAdminTable();
    }
}

// NOTE: Sorting and Searching functions (like sortTable and searchTable) were removed
// for brevity. You can add them back later if needed.