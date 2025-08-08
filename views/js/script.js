document.addEventListener('DOMContentLoaded', function () {
    
    var dropdownToggle = document.getElementById('navbarDropdown');
    var dropdownMenu = dropdownToggle.nextElementSibling;

    
    function toggleDropdown(event) {
        event.preventDefault();
        dropdownMenu.classList.toggle('show');
    }

    
    function closeDropdown(event) {
        if (!dropdownToggle.contains(event.target) && !dropdownMenu.contains(event.target)) {
            dropdownMenu.classList.remove('show');
        }
    }

    dropdownToggle.addEventListener('click', toggleDropdown);
    document.addEventListener('click', closeDropdown);
});
