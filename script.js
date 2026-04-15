// ALL PROJECTS - Exact GitHub repo names
const projects = [
    {name: "The-Rickshaw-Stand", display: "Rickshaw Stand"},
    {name: "tasbeeh-app", display: "Tasbeeh App"},
    {name: "grocery-mission-impossible", display: "Grocery App"},
    {name: "The-Dawn-News-Dynamic-Layout", display: "Dawn News"},
    {name: "The-Savor-Foods-Daily-Ledger", display: "Savor Foods"},
    {name: "-The-NADRA-Portal-Login", display: "NADRA Login"},
    {name: "The-PTA-Tax-Calculator", display: "PTA Tax"},
    {name: "StudentCard", display: "Student Card"},
    {name: "The-Bank-VIP-Identification", display: "Bank VIP"},
    {name: "The-Daraz-Daily-Sales-Report", display: "Daraz Sales"},
    {name: "The-Foodpanda-Menu-Filter", display: "Foodpanda"},
    {name: "The-Hospital-Patient-Registry", display: "Hospital"},
    {name: "zinger-burger-bill-calculator", display: "Zinger Burger"},
    {name: "The-birthday-invitation-assignment-with-tailwind", display: "Birthday Invite"},
    {name: "The-food-blog-card-with-Tailwind", display: "Food Blog"},
    {name: "ammis-grocery-with-tailwind", display: "Ammi's Grocery"},
    {name: "food-street-menu-with-tailwind", display: "Food Street"},
    {name: "urdu-bazzar-with-tailwind", display: "Urdu Bazar"},
    {name: "dhaba-chae-counter-with-tailwind", display: "Dhaba Chai"},
    {name: "background-color-changer-with-tailwind", display: "Color Changer"},
    {name: "ramadan-grocery-list-with-tailwid", display: "Ramadan List"},
    {name: "The-Zinger-Burger-Bill-calculator", display: "Zinger Bill"},
    {name: "The-Reading-Room-Dark-Mode-Toggle", display: "Dark Mode"},
    {name: "Ramadan-grocery-list", display: "Ramadan Grocery"},
    {name: "Background-Color-Changer", display: "BG Changer"}
];

function showProjects() {
    const projectList = document.getElementById('project-list');
    let html = '';
    
    projects.forEach(project => {
        html += `
            <div class="project-card">
                <h3>${project.display}</h3>
                <a href="https://github.com/muhammad06hammad-ship-it/${project.name}" 
                   class="project-link" target="_blank">
                   View on GitHub
                </a>
            </div>
        `;
    });
    
    projectList.innerHTML = html;
}

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ 
            behavior: 'smooth' 
        });
    });
});

// START
document.addEventListener('DOMContentLoaded', function() {
    showProjects();
    console.log('Portfolio Loaded Successfully!');
});