// Sample courses data
const courses = [
    {
        id: 1,
        title: "Algebra Basics",
        subject: "math",
        grade: "grade10",
        description: "Master the fundamentals of algebra with easy-to-follow lessons.",
        duration: "8 hours",
        lessons: 15,
        icon: "fa-calculator",
        resources: ["Video Lessons", "Practice Worksheets", "Quizzes"],
        link: "https://www.khanacademy.org/math/algebra"
    },
    {
        id: 2,
        title: "Physics: Motion & Forces",
        subject: "science",
        grade: "grade11",
        description: "Understand the laws of motion and forces in our universe.",
        duration: "12 hours",
        lessons: 20,
        icon: "fa-atom",
        resources: ["Simulations", "Lab Activities", "Problem Sets"],
        link: "https://phet.colorado.edu/en/simulations/filter?subjects=physics"
    },
    {
        id: 3,
        title: "English Literature",
        subject: "languages",
        grade: "grade12",
        description: "Explore classic literature and improve your analysis skills.",
        duration: "10 hours",
        lessons: 18,
        icon: "fa-book",
        resources: ["Study Guides", "Essay Templates", "Audio Books"],
        link: "https://www.gutenberg.org/"
    },
    {
        id: 4,
        title: "Chemistry Fundamentals",
        subject: "science",
        grade: "grade10",
        description: "Introduction to atoms, elements, and chemical reactions.",
        duration: "15 hours",
        lessons: 25,
        icon: "fa-flask",
        resources: ["Video Demos", "Interactive Periodic Table", "Practice Tests"],
        link: "https://www.ck12.org/chemistry/"
    },
    {
        id: 5,
        title: "World History",
        subject: "humanities",
        grade: "grade11",
        description: "Journey through world history from ancient civilizations to modern times.",
        duration: "20 hours",
        lessons: 30,
        icon: "fa-globe",
        resources: ["Timelines", "Documentary Links", "Study Cards"],
        link: "https://www.worldhistory.org/"
    },
    {
        id: 6,
        title: "Geometry Made Easy",
        subject: "math",
        grade: "grade10",
        description: "Learn about shapes, angles, and proofs in geometry.",
        duration: "14 hours",
        lessons: 22,
        icon: "fa-shapes",
        resources: ["Interactive Diagrams", "Proof Worksheets", "Geometry Tools"],
        link: "https://www.mathsisfun.com/geometry/index.html"
    },
    {
        id: 7,
        title: "Biology: Cells & Genetics",
        subject: "science",
        grade: "grade11",
        description: "Study the building blocks of life and genetic inheritance.",
        duration: "18 hours",
        lessons: 28,
        icon: "fa-dna",
        resources: ["Microscope Images", "Genetics Simulations", "Lab Manuals"],
        link: "https://www.biointeractive.org/"
    },
    {
        id: 8,
        title: "Creative Writing",
        subject: "languages",
        grade: "grade12",
        description: "Develop your creative writing skills and find your unique voice.",
        duration: "16 hours",
        lessons: 24,
        icon: "fa-pen",
        resources: ["Writing Prompts", "Peer Review", "Publishing Guide"],
        link: "https://nanowrimo.org/"
    }
];

// DOM Elements
const coursesGrid = document.getElementById('coursesGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const modal = document.getElementById('courseModal');
const modalContent = document.getElementById('modalContent');

// Initialize courses
function displayCourses(filter = 'all', searchTerm = '') {
    coursesGrid.innerHTML = '';
    
    const filteredCourses = courses.filter(course => {
        const matchesFilter = filter === 'all' || course.subject === filter || course.grade === filter;
        const matchesSearch = searchTerm === '' || 
            course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            course.description.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });
    
    if (filteredCourses.length === 0) {
        coursesGrid.innerHTML = `
            <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: #666; margin-bottom: 1rem;"></i>
                <h3>No courses found</h3>
                <p>Try a different search term or filter</p>
            </div>
        `;
        return;
    }
    
    filteredCourses.forEach(course => {
        const courseElement = document.createElement('div');
        courseElement.className = 'course-card';
        courseElement.innerHTML = `
            <div class="course-image">
                <i class="fas ${course.icon}"></i>
            </div>
            <div class="course-content">
                <div class="course-tags">
                    <span class="tag ${course.subject}">${course.subject.charAt(0).toUpperCase() + course.subject.slice(1)}</span>
                    <span class="tag">${course.grade.replace('grade', 'Grade ')}</span>
                </div>
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                <div class="course-meta">
                    <span><i class="far fa-clock"></i> ${course.duration}</span>
                    <span><i class="fas fa-book-open"></i> ${course.lessons} lessons</span>
                </div>
            </div>
        `;
        
        courseElement.addEventListener('click', () => openCourseModal(course));
        coursesGrid.appendChild(courseElement);
    });
}

// Open course modal
function openCourseModal(course) {
    modalContent.innerHTML = `
        <div class="modal-header">
            <h2>${course.title}</h2>
            <div class="course-tags">
                <span class="tag ${course.subject}">${course.subject.charAt(0).toUpperCase() + course.subject.slice(1)}</span>
                <span class="tag">${course.grade.replace('grade', 'Grade ')}</span>
            </div>
        </div>
        
        <div class="modal-body">
            <div class="course-info">
                <p><i class="far fa-clock"></i> <strong>Duration:</strong> ${course.duration}</p>
                <p><i class="fas fa-book-open"></i> <strong>Lessons:</strong> ${course.lessons}</p>
            </div>
            
            <h3>Course Description</h3>
            <p>${course.description}</p>
            
            <h3>Available Resources</h3>
            <ul>
                ${course.resources.map(resource => `<li>${resource}</li>`).join('')}
            </ul>
            
            <h3>Start Learning</h3>
            <p>This course is available for free at:</p>
            <div class="course-link">
                <a href="${course.link}" target="_blank" class="btn">
                    <i class="fas fa-external-link-alt"></i> Access Course
                </a>
                <p class="note"><small>Note: You'll be redirected to an external educational platform</small></p>
            </div>
            
            <h3>More Free Resources</h3>
            <div class="additional-resources">
                <p>Check out these platforms for more free content:</p>
                <ul>
                    <li><a href="https://www.khanacademy.org" target="_blank">Khan Academy</a></li>
                    <li><a href="https://www.coursera.org" target="_blank">Coursera (free courses)</a></li>
                    <li><a href="https://www.edx.org" target="_blank">edX</a></li>
                    <li><a href="https://www.youtube.com/education" target="_blank">YouTube Education</a></li>
                </ul>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Filter courses
function setupFilters() {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            displayCourses(filter, searchInput.value.toLowerCase());
        });
    });
}

// Search functionality
function searchCourses() {
    const searchTerm = searchInput.value.toLowerCase();
    const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
    displayCourses(activeFilter, searchTerm);
}

// Filter by subject from footer
function filterBySubject(subject) {
    event.preventDefault();
    filterButtons.forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-filter="${subject}"]`).classList.add('active');
    displayCourses(subject, '');
}

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

// Add some CSS for modal content
const modalStyles = document.createElement('style');
modalStyles.textContent = `
    .modal-header {
        margin-bottom: 2rem;
        padding-bottom: 1rem;
        border-bottom: 2px solid #f1f5f9;
    }
    
    .modal-body {
        line-height: 1.8;
    }
    
    .modal-body h3 {
        margin: 1.5rem 0 1rem;
        color: #4361ee;
    }
    
    .course-info {
        display: flex;
        gap: 2rem;
        margin-bottom: 1.5rem;
    }
    
    .modal-body ul {
        padding-left: 1.5rem;
        margin-bottom: 1.5rem;
    }
    
    .modal-body li {
        margin-bottom: 0.5rem;
    }
    
    .course-link {
        background-color: #f8fafc;
        padding: 1.5rem;
        border-radius: 10px;
        margin: 1.5rem 0;
    }
    
    .course-link .btn {
        margin-bottom: 1rem;
    }
    
    .note {
        color: #666;
        font-style: italic;
    }
    
    .additional-resources ul {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 1rem;
    }
    
    .additional-resources a {
        color: #4361ee;
        text-decoration: none;
    }
    
    .additional-resources a:hover {
        text-decoration: underline;
    }
    
    .no-results {
        animation: fadeIn 0.5s ease;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(modalStyles);

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    displayCourses();
    setupFilters();
    
    // Add enter key support for search
    searchInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            searchCourses();
        }
    });
    
    // Add smooth scrolling for navigation links
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});