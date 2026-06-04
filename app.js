// Core Page Switcher Engine
function switchPage(pageId, element) {
    // Hide all pages
    const pages = document.querySelectorAll('.app-page');
    pages.forEach(page => page.classList.remove('active-page'));
    
    // Show requested page
    const targetPage = document.getElementById(pageId);
    if(targetPage) {
        targetPage.classList.add('active-page');
    }

    // Manage styling for sidebar element highlights
    if(element) {
        const buttons = document.querySelectorAll('.menu-btn');
        buttons.forEach(btn => {
            btn.classList.remove('bg-primary-container', 'text-on-primary-container', 'font-semibold');
            btn.classList.add('text-on-surface-variant');
        });
        element.classList.add('bg-primary-container', 'text-on-primary-container', 'font-semibold');
        element.classList.remove('text-on-surface-variant');
    }
    
    // Auto-scroll window directly to topmost interface structure
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Search features simulation mechanics
function triggerTeacherSearch() {
    const val = document.getElementById('teacher-search-input').value.trim();
    const card = document.getElementById('teacher-profile-card');
    if(val === "" || val.toLowerCase() === "tch-2024-042") {
        card.style.opacity = "1";
        alert("Teacher profile found: Mrs. K. A. Nimalka Perera");
    } else {
        alert("No active teacher record discovered matching: " + val);
        card.style.opacity = "0.2";
    }
}

// Student search function
function triggerStudentSearch() {
    const val = document.getElementById('student-search-input').value.trim();
    const card = document.getElementById('student-profile-card');
    if(val === "" || val.toLowerCase() === "stu-8921") {
        card.style.opacity = "1";
        alert("Student profile found: Kasun Perera");
    } else {
        alert("No registered student discovered matching: " + val);
        card.style.opacity = "0.2";
    }
}

// Input visual dynamic styling hooks
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('focus', () => input.parentElement.classList.add('scale-[1.01]'));
    input.addEventListener('blur', () => input.parentElement.classList.remove('scale-[1.01]'));
});
