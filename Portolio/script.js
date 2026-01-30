// DOM Elements
const menuBarIcon = document.getElementById('menuBarIcon');
const menuSidebar = document.getElementById('menuSidebar');
const menuOverlay = document.getElementById('menuOverlay');
const closeMenuBtn = document.getElementById('closeMenuBtn');
const navItems = document.querySelectorAll('.nav-item');
const navbarLinks = document.querySelectorAll('.navbar a');
const header = document.querySelector('.header');
const contactForm = document.getElementById('contactForm');
const backToTopBtn = document.querySelector('.footer-iconTop a');
const iconLines = document.querySelectorAll('.icon-lines span');
const sections = document.querySelectorAll('section');

// Toggle Menu Function
function toggleMenu() {
    menuSidebar.classList.toggle('active');
    menuOverlay.classList.toggle('active');
    document.body.classList.toggle('sidebar-open');
    
    // Animate menu icon lines
    if (menuSidebar.classList.contains('active')) {
        iconLines[0].style.transform = 'rotate(45deg) translate(5px, 4px)';
        iconLines[1].style.opacity = '0';
        iconLines[2].style.transform = 'rotate(-45deg) translate(5px, -4px)';
    } else {
        iconLines[0].style.transform = 'none';
        iconLines[1].style.opacity = '1';
        iconLines[2].style.transform = 'none';
    }
    
    // Prevent body scroll when menu is open
    if (menuSidebar.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

// Close Menu Function
function closeMenu() {
    menuSidebar.classList.remove('active');
    menuOverlay.classList.remove('active');
    document.body.classList.remove('sidebar-open');
    document.body.style.overflow = '';
    
    // Reset menu icon lines
    iconLines[0].style.transform = 'none';
    iconLines[1].style.opacity = '1';
    iconLines[2].style.transform = 'none';
}

// Event Listeners
menuBarIcon.addEventListener('click', toggleMenu);
closeMenuBtn.addEventListener('click', closeMenu);
menuOverlay.addEventListener('click', closeMenu);

// Close menu when clicking a link (for mobile)
navItems.forEach(item => {
    item.addEventListener('click', () => {
        if (window.innerWidth < 768) {
            closeMenu();
        }
    });
});

// Close menu with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && menuSidebar.classList.contains('active')) {
        closeMenu();
    }
});

// Function to update navigation links based on current section
function updateNavLinks(sectionId) {
    // Update sidebar nav items
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${sectionId}`) {
            item.classList.add('active');
        }
    });
    
    // Update navbar links
    navbarLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
        }
    });
}

// Update active link on scroll
function updateActiveLink() {
    const scrollPos = window.scrollY + 200; // Adjusted for better accuracy
    let currentSectionId = '';
    
    // Find which section is currently in view
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            currentSectionId = sectionId;
        }
    });
    
    // If we're at the very top of the page, set Home as active
    if (scrollPos < 200) {
        currentSectionId = 'home';
    }
    
    // Update all navigation links
    if (currentSectionId) {
        updateNavLinks(currentSectionId);
    }
}

// Sticky header
function makeHeaderSticky() {
    header.classList.toggle('sticky', window.scrollY > 100);
}

// Throttle scroll events for performance
let scrollTimeout;
window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        updateActiveLink();
        makeHeaderSticky();
    }, 10);
});

// Animate skills progress bars using Intersection Observer
const skillsSection = document.querySelector('#skills');
let skillsAnimated = false;

if (skillsSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !skillsAnimated) {
                skillsAnimated = true;
                // この部分は削除またはコメントアウトします
                // なぜなら、スキルセクションはグラフィカルなレイアウトに変更されたからです
                // const progressBars = document.querySelectorAll('.skills-content .progress .bar span');
                // progressBars.forEach((bar, index) => {
                //     const percentageText = bar.closest('.progress').querySelector('h3 span').textContent;
                //     const percentage = parseFloat(percentageText.replace('%', ''));
                //     setTimeout(() => {
                //         bar.style.width = `${percentage}%`;
                //     }, index * 200);
                // });
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(skillsSection);
}

// Fade-in animations for sections
const fadeInSections = document.querySelectorAll('section');
const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

fadeInSections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    fadeInObserver.observe(section);
});

// Back to top button functionality
backToTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Form submission handling
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            
            // Close menu if open on mobile
            if (window.innerWidth < 768 && menuSidebar.classList.contains('active')) {
                closeMenu();
            }
            
            // Calculate offset considering sticky header
            const headerHeight = header.offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Update active link immediately
            const sectionId = targetId.substring(1); // Remove the #
            updateNavLinks(sectionId);
        }
    });
});

// Initialize on page load
window.addEventListener('load', () => {
    // Set initial active link
    updateActiveLink();
    
    // Set up click handlers for navbar links
    navbarLinks.forEach(link => {
        link.addEventListener('click', function() {
            const href = this.getAttribute('href');
            const sectionId = href.substring(1);
            updateNavLinks(sectionId);
        });
    });
    
    // Set up click handlers for sidebar nav items
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const href = this.getAttribute('href');
            const sectionId = href.substring(1);
            updateNavLinks(sectionId);
        });
    });
});

// Close menu on window resize (if going from mobile to desktop)
window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && menuSidebar.classList.contains('active')) {
        // On desktop, allow body scroll even when sidebar is open
        document.body.style.overflow = '';
    }
});

// ===========================================
// CHATBOT FUNCTIONALITY - ADDED AT THE END
// ===========================================

// Portfolio Assistant Data
const portfolioData = {
    // Basic Info
    about: {
        name: "Pranshu Pal",
        role: "Frontend Developer",
        description: "Passionate about creating responsive, user-friendly web applications with modern technologies like React, JavaScript, and CSS. Ready to bring ideas to life!",
        websitePurpose: "This portfolio showcases my projects, skills, and experience as a web developer."
    },
    
    // Navigation Pages
    navigation: {
        home: "Home - Main landing page with introduction",
        about: "About - Personal information and background",
        projects: "Projects - All completed projects with details",
        skills: "Skills - Technical skills and abilities",
        education: "Education - Academic background",
        contact: "Contact - Ways to get in touch",
        resume: "Resume - Download my CV/Resume"
    },
    
    // Projects
    projects: [
        {
            name: "E-Commerce Platform",
            description: "Built a full-stack e-commerce site with React, Node.js, and MongoDB. Features include user auth, payment integration, and responsive design.",
            technologies: ["React", "Node.js", "MongoDB"],
            link: "#projects"
        },
        {
            name: "To-Do-List",
            description: "A clean and user-friendly To-Do List Web App built using HTML, CSS, and JavaScript. Helps users organize their daily tasks.",
            technologies: ["HTML", "CSS", "JavaScript"],
            link: "#projects"
        },
        {
            name: "Personal Portfolio",
            description: "This very site! A responsive portfolio built with HTML, CSS, and JavaScript, showcasing skills and projects.",
            technologies: ["HTML", "CSS", "JavaScript"],
            link: "#"
        }
    ],
    
    // Skills
    skills: {
        frontend: ["ReactJS", "HTML5", "CSS3", "JavaScript", "TailwindCSS", "Bootstrap", "Sass"],
        backend: ["NodeJS", "ExpressJS", "Python", "Java", "MongoDB", "MySQL", "AWS"],
        tools: ["GitHub", "WordPress", "Vercel", "Netlify", "Git", "CLI", "VS Code"]
    },
    
    // Education
    education: {
        current: "B.Tech in Computer Science & Engineering - GLA University, Mathura (2023-2027)",
        intermediate: "Intermediate (PCM) - XYZ School (2021-2023)",
        highSchool: "High School (Science) - ABC School (2021)"
    },
    
    // Contact Info
    contact: {
        email: "palpranshu1@gmail.com",
        linkedin: "linkedin.com/in/pranshu-pal",
        github: "github.com/palpranshu1",
        phone: "+91 XXXXX XXXXX"
    },
    
    // Resume
    resume: {
        downloadLink: "resume.pdf",
        format: "PDF",
        lastUpdated: "2024"
    }
};

// Chatbot Responses
const chatbotResponses = {
    // Greetings
    greeting: [
        "Hello! I'm your portfolio assistant. How can I help you today?",
        "Hi there! Ready to explore the portfolio? What would you like to know?",
        "Welcome! I can help you navigate and learn about this portfolio."
    ],
    
    // Basic Info
    basicInfo: [
        `This is ${portfolioData.about.name}'s portfolio website. ${portfolioData.about.websitePurpose}`,
        `Hi! I'm ${portfolioData.about.name}, a ${portfolioData.about.role}. ${portfolioData.about.description}`,
        `You're viewing the portfolio of ${portfolioData.about.name}, showcasing web development projects and skills.`
    ],
    
    // Navigation Help
    navigationHelp: (page) => {
        const pages = {
            home: "The Home page is the main landing area. Scroll down or use the navigation menu to explore sections.",
            about: "The About section contains personal information, background, and career journey.",
            projects: "Projects section displays all completed work with descriptions and technologies used.",
            skills: "Skills section lists all technical abilities categorized by frontend, backend, and tools.",
            education: "Education section shows academic qualifications and achievements.",
            contact: "Contact section has a form and direct contact methods to get in touch.",
            resume: "Resume section allows downloading the CV in PDF format."
        };
        
        return page ? pages[page] || "Use the navigation menu at the top to browse different sections." : 
        "You can navigate using the menu at the top. Available pages: Home, About, Projects, Skills, Education, Contact, Resume.";
    },
    
    // Portfolio Details
    portfolioDetails: {
        skills: [
            `Frontend: ${portfolioData.skills.frontend.join(", ")}`,
            `Backend: ${portfolioData.skills.backend.join(", ")}`,
            `Tools: ${portfolioData.skills.tools.join(", ")}`
        ],
        projects: portfolioData.projects.map(p => 
            `${p.name}: ${p.description} (Technologies: ${p.technologies.join(", ")})`
        ),
        education: [
            `Current: ${portfolioData.education.current}`,
            `Intermediate: ${portfolioData.education.intermediate}`,
            `High School: ${portfolioData.education.highSchool}`
        ],
        experience: [
            "Frontend Developer - Developed responsive UIs and implemented modern design patterns",
            "Internships - Gained practical experience in web development and team collaboration",
            "Freelance Projects - Worked on various client websites and applications"
        ]
    },
    
    // Project Explanations
    projectExplanations: {
        ecommerce: "An online store where users can browse products, add to cart, and make purchases with secure payment processing.",
        taskmanager: "A productivity tool that helps users organize tasks with features like categories, priorities, and progress tracking.",
        portfolio: "This website itself! A responsive portfolio to showcase work with interactive elements and this chatbot."
    },
    
    // Contact & Resume
    contactResume: [
        `Contact via email: ${portfolioData.contact.email}`,
        `Download resume from the Resume section in PDF format`,
        `Connect on LinkedIn: ${portfolioData.contact.linkedin}`,
        `Check code on GitHub: ${portfolioData.contact.github}`
    ],
    
    // General Help
    generalHelp: [
        "I can help you with: Basic info, Navigation, Portfolio details, Project explanations, Contact info, and Resume download.",
        "Try asking about specific projects, skills, or how to navigate the website.",
        "Need help? Ask me about: What this website is about, How to find pages, Details about projects/skills, How to contact, or Download resume."
    ],
    
    // Fallback
    fallback: [
        "I'm here to help with portfolio-related questions. Try asking about navigation, projects, or skills.",
        "I can assist with website navigation, project details, or contact information. What would you like to know?",
        "For portfolio assistance, ask me about: What can this website do? How to navigate? What projects are there? How to contact?"
    ]
};

// Chatbot DOM Elements
const chatbotToggleBtn = document.getElementById('chatbotToggleBtn');
const chatbotCloseBtn = document.getElementById('chatbotCloseBtn');
const chatbotWindow = document.getElementById('chatbotWindow');
const chatbotBody = document.getElementById('chatbotBody');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotSendBtn = document.getElementById('chatbotSendBtn');

// Initialize Chatbot
function initChatbot() {
    // Add welcome message
    addWelcomeMessage();
    
    // Add help categories
    addHelpCategories();
    
    // Event Listeners
    if (chatbotToggleBtn) {
        chatbotToggleBtn.addEventListener('click', toggleChatbot);
    }
    if (chatbotCloseBtn) {
        chatbotCloseBtn.addEventListener('click', toggleChatbot);
    }
    if (chatbotSendBtn) {
        chatbotSendBtn.addEventListener('click', sendMessage);
    }
    
    // Enter key to send message
    if (chatbotInput) {
        chatbotInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // Auto-open after delay on first visit
    if (!sessionStorage.getItem('chatbotVisited')) {
        setTimeout(() => {
            toggleChatbot();
        }, 3000);
        sessionStorage.setItem('chatbotVisited', 'true');
    }
}

// Toggle chatbot window
function toggleChatbot() {
    if (chatbotWindow) {
        chatbotWindow.classList.toggle('active');
        
        if (chatbotWindow.classList.contains('active')) {
            setTimeout(() => {
                if (chatbotInput) chatbotInput.focus();
            }, 300);
        }
    }
}

// Add welcome message
function addWelcomeMessage() {
    if (!chatbotBody) return;
    
    const welcomeDiv = document.createElement('div');
    welcomeDiv.className = 'welcome-message';
    
    const randomGreeting = chatbotResponses.greeting[
        Math.floor(Math.random() * chatbotResponses.greeting.length)
    ];
    
    welcomeDiv.innerHTML = `
        <h4><i class='bx bx-bot'></i> Portfolio Assistant</h4>
        <p>${randomGreeting}</p>
        <p style="margin-top: 8px; font-size: 12px;">I can help you navigate and learn about this portfolio.</p>
    `;
    
    chatbotBody.appendChild(welcomeDiv);
    scrollToBottom();
}

// Add help categories
function addHelpCategories() {
    if (!chatbotBody) return;
    
    const categoriesDiv = document.createElement('div');
    categoriesDiv.className = 'help-categories';
    
    const categories = [
        { icon: 'bx-info-circle', text: 'Basic Info', action: 'basic' },
        { icon: 'bx-navigation', text: 'Navigation', action: 'navigation' },
        { icon: 'bx-briefcase', text: 'Projects', action: 'projects' },
        { icon: 'bx-code-alt', text: 'Skills', action: 'skills' },
        { icon: 'bx-graduation', text: 'Education', action: 'education' },
        { icon: 'bx-envelope', text: 'Contact', action: 'contact' }
    ];
    
    categories.forEach(category => {
        const button = document.createElement('button');
        button.className = 'category-btn';
        button.innerHTML = `
            <i class='bx ${category.icon}'></i>
            <span>${category.text}</span>
        `;
        button.addEventListener('click', () => {
            handleCategoryAction(category.action);
        });
        categoriesDiv.appendChild(button);
    });
    
    chatbotBody.appendChild(categoriesDiv);
    scrollToBottom();
}

// Handle category button click
function handleCategoryAction(action) {
    let response = '';
    
    switch(action) {
        case 'basic':
            response = getRandomResponse(chatbotResponses.basicInfo);
            break;
        case 'navigation':
            response = chatbotResponses.navigationHelp();
            break;
        case 'projects':
            response = "Here are the main projects:\n\n" + 
                      portfolioData.projects.map(p => 
                          `• ${p.name}: ${p.description}\n  Technologies: ${p.technologies.join(", ")}`
                      ).join("\n\n");
            break;
        case 'skills':
            response = "Technical Skills:\n\n" +
                      chatbotResponses.portfolioDetails.skills.join("\n");
            break;
        case 'education':
            response = "Education:\n\n" +
                      chatbotResponses.portfolioDetails.education.join("\n");
            break;
        case 'contact':
            response = "Contact Information:\n\n" +
                      chatbotResponses.contactResume.join("\n");
            break;
    }
    
    addMessageToChat(response, 'bot');
}

// Send message function
function sendMessage() {
    if (!chatbotInput) return;
    
    const message = chatbotInput.value.trim();
    
    if (message) {
        addMessageToChat(message, 'user');
        chatbotInput.value = '';
        
        setTimeout(() => {
            processUserMessage(message);
        }, 500);
    }
}

// Process user message
function processUserMessage(message) {
    showTypingIndicator();
    
    setTimeout(() => {
        removeTypingIndicator();
        const response = generateResponse(message);
        addMessageToChat(response, 'bot');
        
        // Add quick actions for common follow-ups
        if (shouldAddQuickActions(message)) {
            setTimeout(() => {
                addQuickActions(message);
            }, 300);
        }
    }, 800 + Math.random() * 500);
}

// Generate response based on user message
function generateResponse(message) {
    const msg = message.toLowerCase();
    
    // Greetings
    if (msg.match(/\b(hi|hello|hey|greetings)\b/)) {
        return getRandomResponse(chatbotResponses.greeting);
    }
    
    // Basic Info
    if (msg.includes('what is this') || msg.includes('website') || 
        msg.includes('portfolio') || msg.includes('about site')) {
        return getRandomResponse(chatbotResponses.basicInfo);
    }
    
    // Navigation Help
    if (msg.includes('navigate') || msg.includes('find') || 
        msg.includes('where is') || msg.includes('how to find')) {
        
        if (msg.includes('home')) return chatbotResponses.navigationHelp('home');
        if (msg.includes('about')) return chatbotResponses.navigationHelp('about');
        if (msg.includes('project')) return chatbotResponses.navigationHelp('projects');
        if (msg.includes('skill')) return chatbotResponses.navigationHelp('skills');
        if (msg.includes('education')) return chatbotResponses.navigationHelp('education');
        if (msg.includes('contact')) return chatbotResponses.navigationHelp('contact');
        if (msg.includes('resume') || msg.includes('cv')) return chatbotResponses.navigationHelp('resume');
        
        return chatbotResponses.navigationHelp();
    }
    
    // Skills
    if (msg.includes('skill') || msg.includes('tech') || 
        msg.includes('technology') || msg.includes('stack')) {
        return "Technical Skills:\n\n" + 
               chatbotResponses.portfolioDetails.skills.join("\n");
    }
    
    // Projects
    if (msg.includes('project') || msg.includes('work')) {
        if (msg.includes('ecom') || msg.includes('store') || msg.includes('shop')) {
            return chatbotResponses.projectExplanations.ecommerce;
        }
        if (msg.includes('task') || msg.includes('todo')) {
            return chatbotResponses.projectExplanations.taskmanager;
        }
        if (msg.includes('portfolio') || msg.includes('this site')) {
            return chatbotResponses.projectExplanations.portfolio;
        }
        
        return "Main Projects:\n\n" + 
               chatbotResponses.portfolioDetails.projects.join("\n\n");
    }
    
    // Education
    if (msg.includes('education') || msg.includes('study') || 
        msg.includes('school') || msg.includes('college')) {
        return "Education:\n\n" + 
               chatbotResponses.portfolioDetails.education.join("\n");
    }
    
    // Experience
    if (msg.includes('experience') || msg.includes('work history') || 
        msg.includes('job') || msg.includes('career')) {
        return "Experience:\n\n" + 
               chatbotResponses.portfolioDetails.experience.join("\n");
    }
    
    // Contact
    if (msg.includes('contact') || msg.includes('email') || 
        msg.includes('reach') || msg.includes('get in touch')) {
        return "Contact Information:\n\n" + 
               chatbotResponses.contactResume.join("\n");
    }
    
    // Resume
    if (msg.includes('resume') || msg.includes('cv') || 
        msg.includes('download') || msg.includes('hire')) {
        return `Resume available for download in ${portfolioData.resume.format} format. Visit the Resume section or use the download link.`;
    }
    
    // Help
    if (msg.includes('help') || msg.includes('what can') || 
        msg.includes('assist') || msg.includes('guide')) {
        return getRandomResponse(chatbotResponses.generalHelp);
    }
    
    // Default fallback
    return getRandomResponse(chatbotResponses.fallback);
}

// Add message to chat
function addMessageToChat(message, sender) {
    if (!chatbotBody) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}-message`;
    messageDiv.textContent = message;
    chatbotBody.appendChild(messageDiv);
    scrollToBottom();
}

// Show typing indicator
function showTypingIndicator() {
    if (!chatbotBody) return;
    
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;
    chatbotBody.appendChild(typingDiv);
    scrollToBottom();
}

// Remove typing indicator
function removeTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Add quick actions based on context
function addQuickActions(message) {
    if (!chatbotBody) return;
    
    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'quick-actions';
    
    const msg = message.toLowerCase();
    let actions = [];
    
    if (msg.includes('skill') || msg.includes('tech')) {
        actions = ['Show Projects', 'Education', 'Contact', 'Resume'];
    } else if (msg.includes('project')) {
        actions = ['Technical Skills', 'E-commerce Details', 'Task Manager', 'Contact'];
    } else if (msg.includes('contact')) {
        actions = ['Download Resume', 'LinkedIn', 'Email', 'Projects'];
    } else {
        actions = ['Basic Info', 'Navigation Help', 'Projects', 'Skills', 'Contact'];
    }
    
    actions.forEach(action => {
        const button = document.createElement('button');
        button.className = 'quick-action-btn';
        button.textContent = action;
        button.addEventListener('click', () => {
            processUserMessage(action);
        });
        actionsDiv.appendChild(button);
    });
    
    chatbotBody.appendChild(actionsDiv);
    scrollToBottom();
}

// Check if should add quick actions
function shouldAddQuickActions(message) {
    const msg = message.toLowerCase();
    return !msg.includes('hi') && !msg.includes('hello') && 
           !msg.includes('hey') && !msg.includes('help');
}

// Get random response from array
function getRandomResponse(responses) {
    return responses[Math.floor(Math.random() * responses.length)];
}

// Scroll to bottom of chat
function scrollToBottom() {
    if (chatbotBody) {
        chatbotBody.scrollTop = chatbotBody.scrollHeight;
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize chatbot after a short delay to ensure DOM is ready
    setTimeout(() => {
        initChatbot();
    }, 1000);
});

// Make chatbot accessible globally
window.PortfolioAssistant = {
    open: toggleChatbot,
    ask: (question) => {
        if (!chatbotWindow || !chatbotWindow.classList.contains('active')) {
            toggleChatbot();
            setTimeout(() => {
                addMessageToChat(question, 'user');
                processUserMessage(question);
            }, 500);
        } else {
            addMessageToChat(question, 'user');
            processUserMessage(question);
        }
    }
};