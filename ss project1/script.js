"use strict";

// ================================================================
// DATA — Questions (embedded JSON)
// ================================================================
const QUESTION_BANK = {
    html: {
        name: 'HTML',
        icon: 'fab fa-html5',
        difficulty: 'Easy',
        questions: [
            { q: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Transfer Markup Language', 'Home Tool Markup Language'], answer: 0 },
            { q: 'Which tag is used to create a hyperlink?', options: ['<a>', '<link>', '<href>', '<url>'], answer: 0 },
            { q: 'What is the correct HTML element for inserting a line break?', options: ['<br>', '<lb>', '<break>', '<newline>'], answer: 0 },
            { q: 'Which attribute is used to specify the URL of a link?', options: ['src', 'href', 'url', 'link'], answer: 1 },
            { q: 'What is the correct HTML element for the largest heading?', options: ['<h1>', '<h6>', '<heading>', '<head>'], answer: 0 },
            { q: 'Which tag is used to create a table in HTML?', options: ['<table>', '<tab>', '<tbl>', '<grid>'], answer: 0 },
            { q: 'What is the correct HTML for inserting an image?', options: ['<img src="image.jpg">', '<image src="image.jpg">', '<img href="image.jpg">', '<picture src="image.jpg">'], answer: 0 },
            { q: 'Which tag is used for an unordered list?', options: ['<ul>', '<ol>', '<list>', '<li>'], answer: 0 },
            { q: 'What is the correct HTML for creating a checkbox?', options: ['<input type="checkbox">', '<checkbox>', '<input type="check">', '<check>'], answer: 0 },
            { q: 'Which tag is used for a paragraph?', options: ['<p>', '<para>', '<pg>', '<text>'], answer: 0 },
            { q: 'What is the correct HTML for a text input field?', options: ['<input type="text">', '<textfield>', '<input type="input">', '<text>'], answer: 0 },
            { q: 'Which tag is used to define a division or section?', options: ['<div>', '<section>', '<span>', '<block>'], answer: 0 },
            { q: 'What is the correct HTML for a radio button?', options: ['<input type="radio">', '<radio>', '<input type="button">', '<option>'], answer: 0 },
            { q: 'Which tag is used to define a footer?', options: ['<footer>', '<bottom>', '<end>', '<foot>'], answer: 0 },
            { q: 'What is the correct HTML for a drop-down list?', options: ['<select>', '<dropdown>', '<list>', '<option>'], answer: 0 },
            { q: 'Which tag is used to define a navigation?', options: ['<nav>', '<navigation>', '<menu>', '<navi>'], answer: 0 },
            { q: 'What is the correct HTML for an ordered list?', options: ['<ol>', '<ul>', '<list>', '<order>'], answer: 0 },
            { q: 'Which tag is used for a line break in HTML?', options: ['<br>', '<lb>', '<break>', '<newline>'], answer: 0 },
            { q: 'What is the correct HTML for a horizontal rule?', options: ['<hr>', '<line>', '<rule>', '<hline>'], answer: 0 },
            { q: 'Which tag is used to define a header?', options: ['<header>', '<head>', '<top>', '<hdr>'], answer: 0 }
        ]
    },
    css: {
        name: 'CSS',
        icon: 'fab fa-css3-alt',
        difficulty: 'Easy',
        questions: [
            { q: 'What does CSS stand for?', options: ['Cascading Style Sheets', 'Creative Style System', 'Computer Style Sheets', 'Cascading Simple Sheets'], answer: 0 },
            { q: 'Which property is used to change the background color?', options: ['background-color', 'bgcolor', 'background', 'color-background'], answer: 0 },
            { q: 'How do you select an element with class "test"?', options: ['.test', '#test', '*test', 'test'], answer: 0 },
            { q: 'How do you select an element with id "header"?', options: ['#header', '.header', '*header', 'header'], answer: 0 },
            { q: 'Which property is used to change the font size?', options: ['font-size', 'text-size', 'size', 'font'], answer: 0 },
            { q: 'How do you make text bold in CSS?', options: ['font-weight: bold', 'text-weight: bold', 'font: bold', 'bold: true'], answer: 0 },
            { q: 'Which property is used for padding?', options: ['padding', 'margin', 'spacing', 'gap'], answer: 0 },
            { q: 'How do you center a block element?', options: ['margin: auto', 'text-align: center', 'align: center', 'center: true'], answer: 0 },
            { q: 'Which property is used for border radius?', options: ['border-radius', 'radius', 'corner-radius', 'border-corner'], answer: 0 },
            { q: 'What is the default position value?', options: ['static', 'relative', 'absolute', 'fixed'], answer: 0 },
            { q: 'How do you make a flex container?', options: ['display: flex', 'flex: true', 'display: block', 'flex-container'], answer: 0 },
            { q: 'Which property is used for text color?', options: ['color', 'text-color', 'font-color', 'foreground'], answer: 0 },
            { q: 'How do you add a shadow to text?', options: ['text-shadow', 'shadow', 'font-shadow', 'text-glow'], answer: 0 },
            { q: 'Which property is used for margin?', options: ['margin', 'padding', 'spacing', 'gap'], answer: 0 },
            { q: 'What is the z-index used for?', options: ['Stack order', 'Zoom level', 'Z-axis rotation', 'Size'], answer: 0 },
            { q: 'How do you make an element invisible?', options: ['display: none', 'visibility: hidden', 'opacity: 0', 'All of the above'], answer: 3 },
            { q: 'Which property is used for width?', options: ['width', 'size', 'dimension', 'w'], answer: 0 },
            { q: 'How do you apply a gradient background?', options: ['background: linear-gradient()', 'gradient: true', 'background-gradient', 'bg-gradient'], answer: 0 },
            { q: 'Which property is used for animation?', options: ['animation', 'transition', 'transform', 'keyframes'], answer: 0 },
            { q: 'What does the "float" property do?', options: ['Positions element to left/right', 'Makes element float up', 'Changes opacity', 'Adds animation'], answer: 0 }
        ]
    },
    javascript: {
        name: 'JavaScript',
        icon: 'fab fa-js',
        difficulty: 'Medium',
        questions: [
            { q: 'What is the correct way to declare a variable?', options: ['let x;', 'var x;', 'const x;', 'All of the above'], answer: 3 },
            { q: 'What is the output of "typeof null"?', options: ['object', 'null', 'undefined', 'string'], answer: 0 },
            { q: 'Which method is used to add an element to the end of an array?', options: ['push()', 'pop()', 'shift()', 'unshift()'], answer: 0 },
            { q: 'What does "===" do?', options: ['Strict equality', 'Value equality', 'Type conversion', 'Assignment'], answer: 0 },
            { q: 'How do you write a comment in JavaScript?', options: ['// comment', '/* comment */', 'Both', '<!-- comment -->'], answer: 2 },
            { q: 'What is the output of "2 + "2""?', options: ['"22"', '4', 'NaN', 'Error'], answer: 0 },
            { q: 'Which method is used to parse JSON?', options: ['JSON.parse()', 'JSON.stringify()', 'JSON.convert()', 'JSON.decode()'], answer: 0 },
            { q: 'What is a promise?', options: ['Async operation result', 'A function', 'A variable', 'An array'], answer: 0 },
            { q: 'How do you create an arrow function?', options: ['() => {}', 'function() {}', '=> {}', 'arrow() {}'], answer: 0 },
            { q: 'What is the output of "Boolean([])"?', options: ['true', 'false', 'undefined', 'null'], answer: 0 },
            { q: 'Which method is used to remove the last element of an array?', options: ['pop()', 'push()', 'shift()', 'unshift()'], answer: 0 },
            { q: 'What is "this" in JavaScript?', options: ['Current object', 'Global object', 'Function context', 'All of the above'], answer: 3 },
            { q: 'How do you handle errors?', options: ['try...catch', 'if...else', 'throw', 'All of the above'], answer: 3 },
            { q: 'What is a closure?', options: ['Function with access to outer scope', 'A class', 'An array', 'A promise'], answer: 0 },
            { q: 'Which method is used to convert to JSON?', options: ['JSON.stringify()', 'JSON.parse()', 'JSON.encode()', 'JSON.serialize()'], answer: 0 },
            { q: 'What is the output of "[] + []"?', options: ['""', '[]', 'null', 'undefined'], answer: 0 },
            { q: 'How do you check if a value is an array?', options: ['Array.isArray()', 'typeof', 'instanceof', 'isArray()'], answer: 0 },
            { q: 'What is a callback function?', options: ['Function passed as argument', 'A promise', 'An event', 'A variable'], answer: 0 },
            { q: 'Which keyword is used for class inheritance?', options: ['extends', 'inherits', 'super', 'parent'], answer: 0 },
            { q: 'What is the output of "typeof NaN"?', options: ['number', 'NaN', 'undefined', 'string'], answer: 0 }
        ]
    },
    bootstrap: {
        name: 'Bootstrap 5',
        icon: 'fab fa-bootstrap',
        difficulty: 'Easy',
        questions: [
            { q: 'What is Bootstrap?', options: ['CSS framework', 'JavaScript library', 'Backend framework', 'Database'], answer: 0 },
            { q: 'Which class is used for a container?', options: ['.container', '.container-fluid', 'Both', '.wrap'], answer: 2 },
            { q: 'How many columns are in the grid system?', options: ['12', '10', '8', '16'], answer: 0 },
            { q: 'Which class is used for a row?', options: ['.row', '.col', '.grid', '.flex'], answer: 0 },
            { q: 'What does "col-sm-6" mean?', options: ['6 columns on small screens', '6 columns on all screens', 'Small column', 'None'], answer: 0 },
            { q: 'Which class is used for buttons?', options: ['.btn', '.button', '.btn-primary', 'All'], answer: 3 },
            { q: 'What is the default breakpoint for "md"?', options: ['768px', '576px', '992px', '1200px'], answer: 0 },
            { q: 'Which class is used for a navbar?', options: ['.navbar', '.nav', '.navigation', '.menu'], answer: 0 },
            { q: 'How do you create a card?', options: ['.card', '.box', '.panel', '.card-container'], answer: 0 },
            { q: 'Which class is used for a modal?', options: ['.modal', '.dialog', '.popup', '.overlay'], answer: 0 },
            { q: 'What does "d-flex" do?', options: ['Display flex', 'Display block', 'Display none', 'Display inline'], answer: 0 },
            { q: 'Which class is used for text alignment?', options: ['.text-center', '.align-center', '.text-align', '.center'], answer: 0 },
            { q: 'What is the default font size?', options: ['1rem', '16px', 'Both', '14px'], answer: 2 },
            { q: 'Which class is used for a badge?', options: ['.badge', '.label', '.tag', '.pill'], answer: 0 },
            { q: 'How do you create a form group?', options: ['.form-group', '.form-control', '.form', '.field'], answer: 0 },
            { q: 'Which class is used for a progress bar?', options: ['.progress', '.bar', '.progress-bar', '.loading'], answer: 2 },
            { q: 'What does "text-white" do?', options: ['White text', 'White background', 'White border', 'None'], answer: 0 },
            { q: 'Which class is used for a dropdown?', options: ['.dropdown', '.menu', '.select', '.drop'], answer: 0 },
            { q: 'What is "container-fluid"?', options: ['Full width container', 'Fixed container', 'Responsive container', 'None'], answer: 0 },
            { q: 'Which class is used for a tooltip?', options: ['.tooltip', '.tip', '.tool', '.hover'], answer: 0 }
        ]
    },
    python: {
        name: 'Python Basics',
        icon: 'fab fa-python',
        difficulty: 'Medium',
        questions: [
            { q: 'What is the output of "print(2**3)"?', options: ['8', '6', '9', '4'], answer: 0 },
            { q: 'Which is a mutable data type?', options: ['list', 'tuple', 'string', 'int'], answer: 0 },
            { q: 'How do you create a function?', options: ['def', 'function', 'func', 'define'], answer: 0 },
            { q: 'What is the output of "len([1,2,3])"?', options: ['3', '2', '4', '1'], answer: 0 },
            { q: 'Which keyword is used for a loop?', options: ['for', 'while', 'Both', 'loop'], answer: 2 },
            { q: 'What is the output of "5 // 2"?', options: ['2', '2.5', '3', '1'], answer: 0 },
            { q: 'How do you import a module?', options: ['import', 'include', 'require', 'load'], answer: 0 },
            { q: 'What is a dictionary?', options: ['Key-value pairs', 'List', 'Tuple', 'Set'], answer: 0 },
            { q: 'What is the output of "bool(0)"?', options: ['False', 'True', 'None', '0'], answer: 0 },
            { q: 'Which method adds an item to a list?', options: ['append()', 'add()', 'insert()', 'push()'], answer: 0 },
            { q: 'What is the output of "10 % 3"?', options: ['1', '3', '0', '2'], answer: 0 },
            { q: 'How do you handle exceptions?', options: ['try...except', 'try...catch', 'error handling', 'catch'], answer: 0 },
            { q: 'What is a tuple?', options: ['Immutable sequence', 'Mutable list', 'Dictionary', 'Set'], answer: 0 },
            { q: 'What is the output of "print(type([]))"?', options: ['<class "list">', '<class "tuple">', '<class "dict">', '<class "set">'], answer: 0 },
            { q: 'Which keyword is used for inheritance?', options: ['class', 'inherits', 'extends', 'super'], answer: 0 },
            { q: 'What is the output of "3 + 2 * 2"?', options: ['7', '10', '8', '9'], answer: 0 },
            { q: 'How do you create a set?', options: ['{}', '[]', '()', 'set()'], answer: 3 },
            { q: 'What is "None" in Python?', options: ['Null value', 'False', '0', 'Empty string'], answer: 0 },
            { q: 'Which method is used to remove an item?', options: ['remove()', 'pop()', 'del', 'All'], answer: 3 },
            { q: 'What is the output of "2 + "2"" in Python?', options: ['Error', '"22"', '4', '22'], answer: 0 }
        ]
    },
    linux: {
        name: 'Linux Basics',
        icon: 'fab fa-linux',
        difficulty: 'Medium',
        questions: [
            { q: 'What is the Linux kernel?', options: ['Core of the OS', 'Shell', 'File system', 'GUI'], answer: 0 },
            { q: 'Which command is used to list files?', options: ['ls', 'dir', 'list', 'show'], answer: 0 },
            { q: 'What does "cd" do?', options: ['Change directory', 'Create directory', 'Copy directory', 'Clear directory'], answer: 0 },
            { q: 'Which command is used to copy files?', options: ['cp', 'copy', 'mv', 'rm'], answer: 0 },
            { q: 'What is the root directory?', options: ['/', '/home', '/root', '/usr'], answer: 0 },
            { q: 'Which command is used to move/rename files?', options: ['mv', 'cp', 'rm', 'rename'], answer: 0 },
            { q: 'What does "sudo" do?', options: ['Superuser privileges', 'Switch user', 'Run script', 'Exit'], answer: 0 },
            { q: 'Which command is used to remove files?', options: ['rm', 'del', 'remove', 'delete'], answer: 0 },
            { q: 'What is the file permission format?', options: ['rwx', 'abc', '123', 'perm'], answer: 0 },
            { q: 'Which command shows disk usage?', options: ['df', 'du', 'Both', 'disk'], answer: 2 },
            { q: 'What does "grep" do?', options: ['Search text', 'Replace text', 'Count lines', 'Edit text'], answer: 0 },
            { q: 'Which command is used to find files?', options: ['find', 'search', 'locate', 'Both'], answer: 3 },
            { q: 'What is the default shell?', options: ['bash', 'zsh', 'sh', 'fish'], answer: 0 },
            { q: 'Which command is used to change permissions?', options: ['chmod', 'chown', 'chgrp', 'All'], answer: 3 },
            { q: 'What does "ps" do?', options: ['Process status', 'Print string', 'Power save', 'Package search'], answer: 0 },
            { q: 'Which command is used to compress files?', options: ['tar', 'zip', 'gzip', 'All'], answer: 3 },
            { q: 'What is the Linux filesystem?', options: ['Hierarchical structure', 'Flat structure', 'Database', 'Network'], answer: 0 },
            { q: 'Which command is used to check disk space?', options: ['df', 'du', 'Both', 'space'], answer: 2 },
            { q: 'What does "man" do?', options: ['Manual pages', 'Manage files', 'Memory info', 'Menu'], answer: 0 },
            { q: 'Which command is used to exit the shell?', options: ['exit', 'logout', 'quit', 'All'], answer: 3 }
        ]
    },
    aws: {
        name: 'AWS Basics',
        icon: 'fab fa-aws',
        difficulty: 'Hard',
        questions: [
            { q: 'What does AWS stand for?', options: ['Amazon Web Services', 'Advanced Web System', 'Amazon Work System', 'Automated Web Services'], answer: 0 },
            { q: 'What is EC2?', options: ['Virtual machine', 'Database', 'Storage', 'Networking'], answer: 0 },
            { q: 'What does S3 stand for?', options: ['Simple Storage Service', 'Secure Storage System', 'Smart Storage Solution', 'Super Storage'], answer: 0 },
            { q: 'What is RDS?', options: ['Relational Database Service', 'Remote Data Storage', 'Real-time Data System', 'Resource Distribution'], answer: 0 },
            { q: 'What is IAM?', options: ['Identity and Access Management', 'Internet Access Manager', 'Integration and Management', 'Infrastructure Automation'], answer: 0 },
            { q: 'What is the AWS free tier?', options: ['Free usage limit', 'Free account', 'Free storage', 'Free support'], answer: 0 },
            { q: 'What does VPC stand for?', options: ['Virtual Private Cloud', 'Virtual Public Cloud', 'Virtual Private Connection', 'Very Private Cloud'], answer: 0 },
            { q: 'What is Lambda?', options: ['Serverless compute', 'Storage service', 'Database', 'Networking'], answer: 0 },
            { q: 'What is CloudFront?', options: ['CDN service', 'Compute service', 'Storage service', 'Database'], answer: 0 },
            { q: 'What is Route 53?', options: ['DNS service', 'Load balancer', 'Storage', 'Compute'], answer: 0 },
            { q: 'What is the pricing model?', options: ['Pay-as-you-go', 'Fixed price', 'Free', 'Subscription'], answer: 0 },
            { q: 'What is Elastic Beanstalk?', options: ['PaaS service', 'IaaS', 'SaaS', 'FaaS'], answer: 0 },
            { q: 'What is a region?', options: ['Geographic area', 'Data center', 'Availability zone', 'Server'], answer: 0 },
            { q: 'What is the AWS console?', options: ['Web interface', 'CLI tool', 'Mobile app', 'SDK'], answer: 0 },
            { q: 'What is CloudWatch?', options: ['Monitoring service', 'Compute service', 'Storage service', 'Networking'], answer: 0 },
            { q: 'What is the shared responsibility model?', options: ['AWS and customer responsibilities', 'AWS only', 'Customer only', 'Third-party'], answer: 0 },
            { q: 'What is a snapshot?', options: ['Backup copy', 'Live instance', 'Snapshot image', 'Storage volume'], answer: 0 },
            { q: 'What is the difference between scalability and elasticity?', options: ['Scalability is fixed, elasticity is dynamic', 'Same thing', 'Scalability is dynamic', 'Elasticity is fixed'], answer: 0 },
            { q: 'What is a load balancer?', options: ['Distributes traffic', 'Loads data', 'Balances storage', 'Network switch'], answer: 0 },
            { q: 'What is the AWS Marketplace?', options: ['Third-party software', 'AWS services', 'Support', 'Training'], answer: 0 }
        ]
    }
};

// ================================================================
// CORE APP STATE
// ================================================================
const App = {
    currentPage: 'home',
    currentCategory: null,
    questions: [],
    currentIndex: 0,
    answers: [],
    bookmarks: [],
    reviewList: [],
    timer: 60,
    timerInterval: null,
    quizStarted: false,
    isSubmitted: false,
    score: 0,
    correct: 0,
    wrong: 0,
    skipped: 0,
    timeTaken: 0,
    totalQuestions: 0,
    STORAGE_LEADERBOARD: 'quizmaster_leaderboard',
    STORAGE_HISTORY: 'quizmaster_history',
    STORAGE_STREAK: 'quizmaster_streak',
    STORAGE_ACHIEVEMENTS: 'quizmaster_achievements',
    STORAGE_BOOKMARKS: 'quizmaster_bookmarks',
};

// ================================================================
// INIT
// ================================================================
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({ duration: 800, once: true, offset: 80 });

    renderHomeCategories();
    renderAllCategories();
    updateHomeStats();
    updateDashboard();
    updateLeaderboard();
    updateAchievements();
    updateCodeStats();

    // Typing animation
    const texts = ['Ready to challenge yourself?', 'Master any subject.', 'Learn with QuizMaster Pro.', 'Track your progress.'];
    let idx = 0,
        charIdx = 0,
        isDeleting = false;
    const typingEl = document.getElementById('typingText');

    function typeLoop() {
        const current = texts[idx];
        if (!isDeleting) {
            typingEl.textContent = current.substring(0, charIdx + 1);
            charIdx++;
            if (charIdx === current.length) {
                setTimeout(() => { isDeleting = true; }, 2000);
            }
        } else {
            typingEl.textContent = current.substring(0, charIdx - 1);
            charIdx--;
            if (charIdx === 0) {
                isDeleting = false;
                idx = (idx + 1) % texts.length;
            }
        }
        setTimeout(typeLoop, isDeleting ? 40 : 80);
    }
    setTimeout(typeLoop, 500);

    // Contact form
    document.getElementById('contactForm')?.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('cName');
        const email = document.getElementById('cEmail');
        const message = document.getElementById('cMessage');
        let valid = true;
        if (!name.value.trim()) { name.classList.add('is-invalid');
            valid = false; } else name.classList.remove('is-invalid');
        if (!email.value.trim() || !email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) { email.classList.add('is-invalid');
            valid = false; } else email.classList.remove('is-invalid');
        if (!message.value.trim() || message.value.trim().length < 10) { message.classList.add('is-invalid');
            valid = false; } else message.classList.remove('is-invalid');
        if (valid) {
            alert('✅ Thank you for your message! We\'ll get back to you soon.');
            this.reset();
        }
    });

    // Navbar scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', function() {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        document.getElementById('scrollProgress').style.width = (scrollTop / docHeight * 100) + '%';
        document.getElementById('backToTop').classList.toggle('show', scrollTop > 500);
    });

    // Nav link active
    document.querySelectorAll('.navbar .nav-link').forEach(link => {
        link.addEventListener('click', function() {
            document.querySelectorAll('.navbar .nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
});

// ================================================================
// NAVIGATION
// ================================================================
function navigateTo(page) {
    document.querySelectorAll('.page-section').forEach(el => el.classList.remove('active'));
    const target = document.getElementById('page-' + page);
    if (target) target.classList.add('active');

    document.querySelectorAll('.navbar .nav-link').forEach(l => l.classList.remove('active'));
    document.querySelector(`.navbar .nav-link[data-page="${page}"]`)?.classList.add('active');

    App.currentPage = page;

    const menu = document.querySelector('.navbar-collapse');
    if (menu?.classList.contains('show')) {
        document.querySelector('.navbar-toggler')?.click();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (page === 'dashboard') updateDashboard();
    if (page === 'leaderboard') updateLeaderboard();
    if (page === 'home') updateHomeStats();
}

// ================================================================
// RENDER CATEGORIES
// ================================================================
function renderHomeCategories() {
    const container = document.getElementById('homeCategories');
    const cats = Object.keys(QUESTION_BANK).slice(0, 6);
    container.innerHTML = cats.map(key => {
        const cat = QUESTION_BANK[key];
        return `
                <div class="category-card" onclick="selectCategory('${key}')">
                    <div class="icon"><i class="${cat.icon}"></i></div>
                    <div class="name">${cat.name}</div>
                    <div class="count">${cat.questions.length} Questions</div>
                    <span class="difficulty difficulty-${cat.difficulty.toLowerCase()}">${cat.difficulty}</span>
                </div>
            `;
    }).join('');
}

function renderAllCategories() {
    const container = document.getElementById('allCategories');
    const cats = Object.keys(QUESTION_BANK);
    container.innerHTML = cats.map(key => {
        const cat = QUESTION_BANK[key];
        return `
                <div class="category-card" onclick="selectCategory('${key}')">
                    <div class="icon"><i class="${cat.icon}"></i></div>
                    <div class="name">${cat.name}</div>
                    <div class="count">${cat.questions.length} Questions</div>
                    <span class="difficulty difficulty-${cat.difficulty.toLowerCase()}">${cat.difficulty}</span>
                </div>
            `;
    }).join('');
}

// ================================================================
// SELECT CATEGORY → START QUIZ
// ================================================================
function selectCategory(key) {
    const cat = QUESTION_BANK[key];
    if (!cat) return;

    App.currentCategory = key;
    App.questions = cat.questions.map(q => ({ ...q }));
    App.totalQuestions = App.questions.length;
    App.currentIndex = 0;
    App.answers = new Array(App.totalQuestions).fill(null);
    App.bookmarks = [];
    App.reviewList = [];
    App.isSubmitted = false;
    App.correct = 0;
    App.wrong = 0;
    App.skipped = 0;
    App.timer = 60;
    App.timeTaken = 0;
    App.quizStarted = true;

    App.questions.forEach(q => {
        if (Math.random() > 0.5) {
            const shuffled = q.options.map((o, i) => ({ o, i }));
            shuffled.sort(() => Math.random() - 0.5);
            const newOptions = shuffled.map(item => item.o);
            const newAnswer = shuffled.findIndex(item => item.i === q.answer);
            q.options = newOptions;
            q.answer = newAnswer;
        }
    });

    App.questions.sort(() => Math.random() - 0.5);

    navigateTo('quiz');
    renderQuiz();
    startTimer();
}

// ================================================================
// QUIZ RENDER
// ================================================================
function renderQuiz() {
    const q = App.questions[App.currentIndex];
    if (!q) return;

    const total = App.totalQuestions;
    const idx = App.currentIndex;

    document.getElementById('quizTitle').textContent = `${QUESTION_BANK[App.currentCategory]?.name || 'Quiz'} Challenge`;
    document.getElementById('quizCategory').textContent = QUESTION_BANK[App.currentCategory]?.name || '—';
    document.getElementById('quizDifficulty').textContent = QUESTION_BANK[App.currentCategory]?.difficulty || '—';
    document.getElementById('quizQuestionCount').textContent = total;
    document.getElementById('progressLabel').textContent = `Question ${idx + 1} of ${total}`;
    document.getElementById('progressFill').style.width = `${((idx + 1) / total) * 100}%`;
    document.getElementById('progressPercent').textContent = `${Math.round(((idx + 1) / total) * 100)}%`;

    document.getElementById('quizQuestion').textContent = q.q;

    const letters = ['A', 'B', 'C', 'D'];
    const container = document.getElementById('quizOptions');
    container.innerHTML = q.options.map((opt, i) => {
        const selected = App.answers[idx] === i ? 'selected' : '';
        const disabled = App.isSubmitted ? 'disabled' : '';
        return `
                <div class="option ${selected} ${disabled}" onclick="${App.isSubmitted ? '' : `selectOption(${i})`}">
                    <span class="letter">${letters[i]}</span>
                    <span>${opt}</span>
                </div>
            `;
    }).join('');

    document.getElementById('btnPrev').disabled = idx === 0;
    document.getElementById('btnNext').style.display = idx === total - 1 ? 'none' : 'inline-block';
    document.getElementById('btnSubmit').style.display = idx === total - 1 ? 'inline-flex' : 'none';

    const bookmarkBtn = document.getElementById('btnBookmark');
    const isBookmarked = App.bookmarks.includes(idx);
    bookmarkBtn.innerHTML = `<i class="fas fa-${isBookmarked ? 'solid' : 'regular'} fa-bookmark"></i> ${isBookmarked ? 'Unbookmark' : 'Bookmark'}`;

    const reviewBtn = document.getElementById('btnReview');
    const isReviewed = App.reviewList.includes(idx);
    reviewBtn.innerHTML = `<i class="fas fa-${isReviewed ? 'solid' : 'regular'} fa-flag"></i> ${isReviewed ? 'Unmark' : 'Mark for Review'}`;

    document.getElementById('timerDisplay').textContent = App.timer;
    updateTimerStyle();
}

function selectOption(index) {
    if (App.isSubmitted) return;
    App.answers[App.currentIndex] = index;
    renderQuiz();
}

function nextQuestion() {
    if (App.currentIndex < App.totalQuestions - 1) {
        App.currentIndex++;
        renderQuiz();
    }
}

function prevQuestion() {
    if (App.currentIndex > 0) {
        App.currentIndex--;
        renderQuiz();
    }
}

function skipQuestion() {
    if (App.isSubmitted) return;
    App.answers[App.currentIndex] = -1;
    if (App.currentIndex < App.totalQuestions - 1) {
        App.currentIndex++;
        renderQuiz();
    }
}

function toggleBookmark() {
    const idx = App.currentIndex;
    const pos = App.bookmarks.indexOf(idx);
    if (pos > -1) App.bookmarks.splice(pos, 1);
    else App.bookmarks.push(idx);
    renderQuiz();
    localStorage.setItem(App.STORAGE_BOOKMARKS, JSON.stringify(App.bookmarks));
}

function toggleReview() {
    const idx = App.currentIndex;
    const pos = App.reviewList.indexOf(idx);
    if (pos > -1) App.reviewList.splice(pos, 1);
    else App.reviewList.push(idx);
    renderQuiz();
}

// ================================================================
// TIMER
// ================================================================
function startTimer() {
    clearInterval(App.timerInterval);
    App.timer = 60;
    document.getElementById('timerDisplay').textContent = App.timer;
    updateTimerStyle();

    App.timerInterval = setInterval(() => {
        App.timer--;
        document.getElementById('timerDisplay').textContent = App.timer;
        updateTimerStyle();
        if (App.timer <= 0) {
            clearInterval(App.timerInterval);
            submitQuiz();
        }
    }, 1000);
}

function updateTimerStyle() {
    const el = document.getElementById('timerCircle');
    el.classList.remove('warning', 'danger');
    if (App.timer <= 10) el.classList.add('danger');
    else if (App.timer <= 20) el.classList.add('warning');
}

// ================================================================
// SUBMIT QUIZ
// ================================================================
function submitQuiz() {
    if (App.isSubmitted) return;
    clearInterval(App.timerInterval);
    App.isSubmitted = true;
    App.timeTaken = 60 - App.timer;

    App.correct = 0;
    App.wrong = 0;
    App.skipped = 0;

    App.answers.forEach((ans, i) => {
        if (ans === null || ans === -1) {
            App.skipped++;
        } else if (ans === App.questions[i].answer) {
            App.correct++;
        } else {
            App.wrong++;
        }
    });

    App.score = Math.round((App.correct / App.totalQuestions) * 100);

    saveHistory();

    navigateTo('results');
    renderResults();

    updateDashboard();
    updateLeaderboard();
    updateHomeStats();
    updateAchievements();

    if (App.score >= 70) launchConfetti();
}

function retryQuiz() {
    if (App.currentCategory) {
        selectCategory(App.currentCategory);
    } else {
        navigateTo('categories');
    }
}

// ================================================================
// RESULTS
// ================================================================
function renderResults() {
    const score = App.score;
    const total = App.totalQuestions;

    document.getElementById('resultScore').textContent = score + '%';
    document.getElementById('resultCorrect').textContent = App.correct;
    document.getElementById('resultWrong').textContent = App.wrong;
    document.getElementById('resultSkipped').textContent = App.skipped;
    document.getElementById('resultTime').textContent = App.timeTaken + 's';

    const circumference = 477;
    const offset = circumference - (score / 100) * circumference;
    document.getElementById('scoreCircle').style.strokeDasharray = `${offset}, ${circumference}`;

    const gradeEl = document.getElementById('resultGrade');
    let grade, msg;
    if (score >= 90) { grade = 'A+ — Outstanding!';
        msg = 'Exceptional performance! You\'re a master of this subject.'; } else if (score >= 75) { grade =
            'A — Excellent!';
        msg = 'Great job! You have a strong understanding of this topic.'; } else if (score >= 60) { grade =
            'B — Good!';
        msg = 'Good effort! Review the areas you missed and try again.'; } else if (score >= 40) { grade = 'C — Fair.';
        msg = 'Keep practicing! Focus on the concepts you found challenging.'; } else { grade = 'D — Needs Improvement.';
        msg = 'Don\'t give up! Go through the material and retry the quiz.'; }

    gradeEl.textContent = grade;
    gradeEl.className = 'results-grade ' + (score >= 75 ? 'grade-a' : score >= 60 ? 'grade-b' : score >= 40 ? 'grade-c' :
        'grade-d');
    document.getElementById('resultMessage').textContent = msg;
}

// ================================================================
// SAVE HISTORY & LEADERBOARD
// ================================================================
function saveHistory() {
    const history = JSON.parse(localStorage.getItem(App.STORAGE_HISTORY) || '[]');
    const entry = {
        category: App.currentCategory,
        categoryName: QUESTION_BANK[App.currentCategory]?.name || 'Unknown',
        score: App.score,
        correct: App.correct,
        wrong: App.wrong,
        skipped: App.skipped,
        total: App.totalQuestions,
        time: App.timeTaken,
        date: new Date().toISOString(),
        grade: App.score >= 75 ? 'A' : App.score >= 60 ? 'B' : App.score >= 40 ? 'C' : 'D'
    };
    history.unshift(entry);
    if (history.length > 50) history.pop();
    localStorage.setItem(App.STORAGE_HISTORY, JSON.stringify(history));

    const leaderboard = JSON.parse(localStorage.getItem(App.STORAGE_LEADERBOARD) || '[]');
    const existing = leaderboard.findIndex(l => l.category === App.currentCategory && l.score === App.score && l.time ===
        App.timeTaken);
    if (existing === -1) {
        leaderboard.push({
            player: 'You',
            category: App.currentCategory,
            categoryName: QUESTION_BANK[App.currentCategory]?.name || 'Unknown',
            score: App.score,
            time: App.timeTaken,
            date: new Date().toISOString()
        });
        leaderboard.sort((a, b) => b.score - a.score || a.time - b.time);
        if (leaderboard.length > 100) leaderboard.pop();
        localStorage.setItem(App.STORAGE_LEADERBOARD, JSON.stringify(leaderboard));
    }
}

// ================================================================
// LEADERBOARD
// ================================================================
function updateLeaderboard() {
    const data = JSON.parse(localStorage.getItem(App.STORAGE_LEADERBOARD) || '[]');
    const tbody = document.getElementById('leaderboardBody');
    const empty = document.getElementById('leaderboardEmpty');

    if (data.length === 0) {
        tbody.innerHTML = '';
        empty.style.display = 'block';
        return;
    }
    empty.style.display = 'none';

    tbody.innerHTML = data.slice(0, 20).map((entry, i) => {
        const rank = i + 1;
        let rankClass = '';
        if (rank === 1) rankClass = 'gold';
        else if (rank === 2) rankClass = 'silver';
        else if (rank === 3) rankClass = 'bronze';
        const date = new Date(entry.date).toLocaleDateString();
        return `
                <tr>
                    <td class="rank ${rankClass}">${rank}</td>
                    <td class="player-name">${entry.player || 'Anonymous'}</td>
                    <td>${entry.categoryName || entry.category}</td>
                    <td class="score">${entry.score}%</td>
                    <td>${entry.time}s</td>
                    <td style="font-size:0.75rem;color:var(--text-muted);">${date}</td>
                </tr>
            `;
    }).join('');
}

// ================================================================
// DASHBOARD
// ================================================================
function updateDashboard() {
    const history = JSON.parse(localStorage.getItem(App.STORAGE_HISTORY) || '[]');
    const total = history.length;
    const avg = total > 0 ? Math.round(history.reduce((s, h) => s + h.score, 0) / total) : 0;
    const best = total > 0 ? Math.max(...history.map(h => h.score)) : 0;

    document.getElementById('dashQuizzes').textContent = total;
    document.getElementById('dashAvg').textContent = avg + '%';
    document.getElementById('dashBest').textContent = best + '%';

    let streak = 0;
    if (history.length > 0) {
        let i = 0;
        while (i < history.length && history[i].score >= 50) { streak++;
            i++; }
    }
    document.getElementById('dashStreak').textContent = streak;

    const perf = {};
    history.forEach(h => {
        const key = h.category || 'unknown';
        if (!perf[key]) perf[key] = { total: 0, sum: 0, count: 0 };
        perf[key].sum += h.score;
        perf[key].count++;
        perf[key].total = perf[key].sum / perf[key].count;
    });

    const container = document.getElementById('categoryPerformance');
    const keys = Object.keys(perf);
    if (keys.length === 0) {
        container.innerHTML = '<p style="color:var(--text-muted);">No data yet. Play a quiz to see performance.</p>';
    } else {
        container.innerHTML = keys.map(key => {
            const p = perf[key];
            const name = QUESTION_BANK[key]?.name || key;
            const avgScore = Math.round(p.total);
            return `
                    <div style="display:flex;justify-content:space-between;padding:0.4rem 0;border-bottom:1px solid var(--border);">
                        <span>${name}</span>
                        <span style="font-weight:600;color:${avgScore >= 75 ? 'var(--success)' : avgScore >= 50 ? 'var(--warning)' : 'var(--danger)'};">${avgScore}% (${p.count})</span>
                    </div>
                `;
        }).join('');
    }

    const recent = document.getElementById('recentActivity');
    if (history.length === 0) {
        recent.innerHTML = '<p style="color:var(--text-muted);">No recent activity.</p>';
    } else {
        recent.innerHTML = history.slice(0, 5).map(h => {
            const date = new Date(h.date).toLocaleDateString();
            return `
                    <div style="display:flex;justify-content:space-between;padding:0.3rem 0;border-bottom:1px solid var(--border);font-size:0.85rem;">
                        <span>${h.categoryName || h.category}</span>
                        <span style="font-weight:600;color:${h.score >= 75 ? 'var(--success)' : 'var(--warning)'};">${h.score}%</span>
                        <span style="font-size:0.7rem;color:var(--text-muted);">${date}</span>
                    </div>
                `;
        }).join('');
    }
}

function updateHomeStats() {
    const history = JSON.parse(localStorage.getItem(App.STORAGE_HISTORY) || '[]');
    const total = history.length;
    const avg = total > 0 ? Math.round(history.reduce((s, h) => s + h.score, 0) / total) : 0;
    const best = total > 0 ? Math.max(...history.map(h => h.score)) : 0;

    document.getElementById('statQuizzes').textContent = total;
    document.getElementById('statAvg').textContent = avg + '%';
    document.getElementById('statBest').textContent = best + '%';
}

function updateCodeStats() {
    const history = JSON.parse(localStorage.getItem(App.STORAGE_HISTORY) || '[]');
    const total = history.length;
    const avg = total > 0 ? Math.round(history.reduce((s, h) => s + h.score, 0) / total) : 0;
    const best = total > 0 ? Math.max(...history.map(h => h.score)) : 0;

    document.getElementById('codeQuizzes').textContent = total;
    document.getElementById('codeScore').textContent = avg + '%';
    document.getElementById('codeRank').textContent = best > 0 ? best + '%' : '—';
}

// ================================================================
// ACHIEVEMENTS
// ================================================================
function updateAchievements() {
    const history = JSON.parse(localStorage.getItem(App.STORAGE_HISTORY) || '[]');
    const achievements = [
        { id: 'first_quiz', icon: '🎯', name: 'First Quiz', unlocked: history.length >= 1 },
        { id: 'quiz_master', icon: '🏆', name: 'Quiz Master', unlocked: history.some(h => h.score >= 90) },
        { id: 'consistent', icon: '📈', name: 'Consistent', unlocked: history.length >= 5 && history.every(h => h
                .score >= 50) },
        { id: 'perfectionist', icon: '💯', name: 'Perfectionist', unlocked: history.some(h => h.score === 100) },
        { id: 'streak_3', icon: '🔥', name: '3-Streak', unlocked: (() => { let s = 0; for (let i = 0; i < history
                    .length && history[i].score >= 50; i++) s++; return s >= 3; })() },
        { id: 'learner', icon: '📚', name: 'Learner', unlocked: history.length >= 3 },
        { id: 'challenger', icon: '⚡', name: 'Challenger', unlocked: history.some(h => h.category === 'aws') },
        { id: 'explorer', icon: '🌍', name: 'Explorer', unlocked: new Set(history.map(h => h.category)).size >= 3 },
    ];

    const grid = document.getElementById('achievementGrid');
    grid.innerHTML = achievements.map(a => `
            <div class="achievement-item ${a.unlocked ? 'unlocked' : 'locked'}">
                <div class="icon">${a.icon}</div>
                <span class="name">${a.name}</span>
            </div>
        `).join('');

    localStorage.setItem(App.STORAGE_ACHIEVEMENTS, JSON.stringify(achievements));
}

// ================================================================
// CONFETTI
// ================================================================
function launchConfetti() {
    const container = document.createElement('div');
    container.className = 'confetti-container';
    document.body.appendChild(container);

    const colors = ['#F59E0B', '#FCD34D', '#D97706', '#FBBF24', '#FDE68A', '#FFD700', '#FFA500', '#F97316'];

    for (let i = 0; i < 120; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + '%';
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.width = (Math.random() * 8 + 4) + 'px';
        piece.style.height = (Math.random() * 8 + 4) + 'px';
        piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        piece.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
        piece.style.animationDelay = (Math.random() * 1.2) + 's';
        piece.style.transform = `rotate(${Math.random() * 360}deg)`;
        container.appendChild(piece);
    }

    setTimeout(() => container.remove(), 4000);
}

// ================================================================
// FAQ TOGGLE
// ================================================================
function toggleFaq(el) {
    el.classList.toggle('open');
}

// ================================================================
// KEYBOARD SHORTCUTS
// ================================================================
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const menu = document.querySelector('.navbar-collapse');
        if (menu?.classList.contains('show')) document.querySelector('.navbar-toggler')?.click();
    }

    if (App.currentPage === 'quiz' && !App.isSubmitted) {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            if (App.currentIndex < App.totalQuestions - 1) nextQuestion();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            if (App.currentIndex > 0) prevQuestion();
        } else if (e.key === 's' || e.key === 'S') {
            e.preventDefault();
            skipQuestion();
        } else if (e.key >= '1' && e.key <= '4') {
            const idx = parseInt(e.key) - 1;
            const options = document.querySelectorAll('.quiz-options .option');
            if (options[idx] && !options[idx].classList.contains('disabled')) {
                selectOption(idx);
            }
        }
    }
});

console.log('🚀 QuizMaster Pro loaded successfully.');
console.log('✨ Premium EdTech platform with warm gold theme.');