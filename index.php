<?php
$page_title = "Cacious Portfolio - Home & Project Directory";
include 'includes/header.php';
?>

<!-- HERO SECTION -->
<section class="hero" style="background: linear-gradient(to bottom, rgba(11, 15, 25, 0.55), var(--bg-color)), url('static/multimedia/profile.jpg'); background-size: cover; background-position: center 65%;">
    <div class="hero-content">
        <div class="welcome-tag">WELCOME TO MY PORTFOLIO</div>
        <h1>Hello, I am <span class="highlight">Cacious</span></h1>
        <p class="typed-text">IT Student at USTED | Web Developer | Tech Educator</p>
        <div class="cta-buttons">
            <a href="projects.php" class="btn"><i class="fas fa-folder-open" style="margin-right: 8px;"></i>Explore All Projects</a>
            <a href="multimedia.php" class="btn btn-secondary"><i class="fas fa-photo-video" style="margin-right: 8px;"></i>Multimedia Studio</a>
            <a href="contact.php" class="btn btn-secondary">Get In Touch</a>
        </div>
        <div class="hero-stats">
            <div class="stat-pill">
                <strong>12+</strong>
                <span>GitHub Repositories</span>
            </div>
            <div class="stat-pill">
                <strong>Full-Stack</strong>
                <span>JS, TS, PHP &amp; Python</span>
            </div>
            <div class="stat-pill">
                <strong>Dynamic</strong>
                <span>Media Gallery Studio</span>
            </div>
        </div>
    </div>
</section>

<!-- PROJECT DIRECTORY SECTION -->
<section class="content" style="padding-bottom: 40px;">
    <div class="section-header">
        <h2>Project Directory</h2>
        <div class="bar"></div>
        <p class="section-desc">Quick access to every section of this portfolio workspace, GitHub projects, and media tools.</p>
    </div>

    <div class="directory-grid">
        <a href="projects.php" class="directory-card">
            <div class="dir-top">
                <div class="dir-icon"><i class="fab fa-github"></i></div>
                <span class="dir-path">projects.php</span>
            </div>
            <h3>GitHub &amp; Portfolio Projects</h3>
            <p>Browse all 12 repositories from @Caciousawuah including GPPMS, CaciousBibleQuiz, QUIZ_HUB, and Erico Enterprise.</p>
        </a>

        <a href="multimedia.php" class="directory-card">
            <div class="dir-top">
                <div class="dir-icon"><i class="fas fa-photo-video"></i></div>
                <span class="dir-path">multimedia.php</span>
            </div>
            <h3>Multimedia Upload Studio</h3>
            <p>Upload new pictures, videos, or audio anytime directly into your portfolio gallery and view in fullscreen.</p>
        </a>

        <a href="about.php" class="directory-card">
            <div class="dir-top">
                <div class="dir-icon"><i class="fas fa-user-graduate"></i></div>
                <span class="dir-path">about.php</span>
            </div>
            <h3>About &amp; Technical Skills</h3>
            <p>Learn about Awuah Cacious Atta, USTED IT education, core stack proficiency, and engineering journey.</p>
        </a>

        <a href="contact.php" class="directory-card">
            <div class="dir-top">
                <div class="dir-icon"><i class="fas fa-paper-plane"></i></div>
                <span class="dir-path">contact.php</span>
            </div>
            <h3>Contact &amp; Social Hub</h3>
            <p>Send a message stored in SQLite or connect directly via GitHub, LinkedIn, Facebook, and Email.</p>
        </a>
    </div>
</section>

<!-- SERVICES SECTION -->
<section class="content" style="padding-top: 40px;">
    <div class="section-header">
        <h2>What I Do</h2>
        <div class="bar"></div>
        <p class="section-desc">Building digital solutions that bridge technical complexity and user simplicity.</p>
    </div>

    <div class="services-grid">
        <div class="service-card">
            <div class="service-icon"><i class="fas fa-code"></i></div>
            <h3>Web Development</h3>
            <p>Creating responsive, dynamic websites and web apps with clean TypeScript, JavaScript, Firebase, and PHP/SQLite backends.</p>
        </div>

        <div class="service-card">
            <div class="service-icon"><i class="fas fa-graduation-cap"></i></div>
            <h3>Tech Education</h3>
            <p>Passionately teaching programming and building interactive educational tools like Quiz Hub and Bible Quiz platforms.</p>
        </div>

        <div class="service-card">
            <div class="service-icon"><i class="fas fa-lightbulb"></i></div>
            <h3>Software Engineering</h3>
            <p>Collaborating on real-world software engineering systems like GPPMS to solve accountability and workflow challenges.</p>
        </div>
    </div>

    <div class="section-cta-center">
        <a href="projects.php" class="btn">See All 14 Portfolio &amp; GitHub Projects <i class="fas fa-arrow-right" style="margin-left: 8px;"></i></a>
    </div>
</section>

<?php
include 'includes/footer.php';
?>
