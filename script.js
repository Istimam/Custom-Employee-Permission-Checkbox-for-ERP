document.addEventListener('DOMContentLoaded', () => {
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');

    // Core Elements
    const userCheckbox = document.getElementById('userCheckbox');
    const posSection = document.getElementById('posSection');
    const posAdminCheckbox = document.getElementById('posAdminCheckbox');
    const hideStockCheckbox = document.getElementById('hideStockCheckbox');
    const auditCheckboxes = document.querySelectorAll('.audit-checkbox');
    const auditAlert = document.getElementById('auditAlert');
    const posChildren = document.querySelectorAll('.pos-child');

    // Helper function to update the visual style of a label based on its checkbox
    function updateLabelStyle(checkbox) {
        const label = checkbox.closest('.checkbox-label');
        if (checkbox.checked) {
            label.classList.add('checked');
        } else {
            label.classList.remove('checked');
        }
    }

    // Set initial visual states for all checkboxes
    checkboxes.forEach(checkbox => {
        updateLabelStyle(checkbox);

        checkbox.addEventListener('change', (e) => {
            updateLabelStyle(e.target);
        });
    });

    // 1. User Checkbox Logic
    userCheckbox.addEventListener('change', (e) => {
        const isChecked = e.target.checked;

        // Toggle visibility
        posSection.style.display = isChecked ? 'block' : 'none';

        // Uncheck all POS checkboxes (including Admin, Hide Stock, and Children)
        const allPosCheckboxes = posSection.querySelectorAll('input[type="checkbox"]');
        allPosCheckboxes.forEach(cb => {
            cb.checked = false;
            updateLabelStyle(cb);
        });

        // Check if audit alert needs updating
        checkAuditAlert();
    });

    // 2. POS Admin Logic
    posAdminCheckbox.addEventListener('change', (e) => {
        const isChecked = e.target.checked;

        // Select or deselect all children based on posAdmin state (Except Hide Stock in Sales)
        posChildren.forEach(child => {
            child.checked = isChecked;
            updateLabelStyle(child);
        });

        // Trigger audit alert check manually in case audit checkboxes were affected
        checkAuditAlert();
    });

    // POS Child logic (to uncheck POS Admin if any child is unchecked)
    posChildren.forEach(child => {
        child.addEventListener('change', (e) => {
            if (!e.target.checked) {
                // If any child is unchecked, POS Admin must be unchecked
                posAdminCheckbox.checked = false;
                updateLabelStyle(posAdminCheckbox);
            } else {
                // If a child is checked, check if ALL children are now checked
                // If they are, we can automatically check POS Admin
                const allChecked = Array.from(posChildren).every(c => c.checked);
                if (allChecked) {
                    posAdminCheckbox.checked = true;
                    updateLabelStyle(posAdminCheckbox);
                }
            }
        });
    });

    // 3. Audit Alert Logic
    function checkAuditAlert() {
        // If either audit checkbox is checked AND user section is expanded, show the alert
        const anyAuditChecked = Array.from(auditCheckboxes).some(cb => cb.checked);
        const userExpanded = userCheckbox.checked;
        auditAlert.style.display = (anyAuditChecked && userExpanded) ? 'flex' : 'none';
    }

    auditCheckboxes.forEach(auditCb => {
        auditCb.addEventListener('change', checkAuditAlert);
    });

});
