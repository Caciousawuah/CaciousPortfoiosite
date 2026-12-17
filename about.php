<?php
$page_title = "Cacious Portfolio - About Me";
include 'includes/header.php';
?>

<section class="content">
    <div class="section-header">
        <h2>About Me</h2>
        <div class="bar"></div>
    </div>
    
    <div class="about-container">
        <div class="about-img-box">
            <img src="static/multimedia/profile.jpg" alt="Profile of Cacious" class="profile-img">
        </div>
        <div class="about-details">
            <h3>Awuah Cacious Atta</h3>
            <p class="subtitle">IT Student | Web Developer | Tech Instructor</p>
            <p class="bio-text">
                I am an IT student at USTED, deeply passionate about technology, teaching, and impacting lives through software development and innovation.
            </p>
            <p class="bio-text">
                My journey in tech is driven by a desire to create meaningful digital solutions, and I constantly seek to learn, grow, and apply my skills in real-world scenarios. Whether it's web development, problem-solving, or sharing knowledge with others, I am always ready for the next challenge!
            </p>
            <div class="personal-info">
                <div class="info-item">
                    <span class="info-label"><i class="fas fa-graduation-cap"></i> Education:</span>
                    <span class="info-value">IT Student at USTED</span>
                </div>
                <div class="info-item">
                    <span class="info-label"><i class="fab fa-github"></i> GitHub:</span>
                    <span class="info-value"><a href="https://github.com/Caciousawuah" target="_blank" rel="noopener noreferrer">github.com/Caciousawuah</a></span>
                </div>
                <div class="info-item">
                    <span class="info-label"><i class="fas fa-envelope"></i> Email:</span>
                    <span class="info-value"><a href="mailto:caciousawuah678@gmail.com">caciousawuah678@gmail.com</a></span>
                </div>
                <div class="info-item">
                    <span class="info-label"><i class="fas fa-map-marker-alt"></i> Location:</span>
                    <span class="info-value">Ghana</span>
                </div>
            </div>
        </div>
    </div>

    <!-- SKILLS SECTION -->
    <div class="skills-container">
        <h3>My Toolbox</h3>
        <div class="skills-bar-grid">
            <div class="skill-bar-wrapper">
                <div class="skill-info">
                    <span>HTML5 / CSS3</span>
                    <span>90%</span>
                </div>
                <div class="skill-progress-bg">
                    <div class="skill-progress-bar" style="width: 90%;"></div>
                </div>
            </div>
            
            <div class="skill-bar-wrapper">
                <div class="skill-info">
                    <span>JavaScript / TypeScript</span>
                    <span>80%</span>
                </div>
                <div class="skill-progress-bg">
                    <div class="skill-progress-bar" style="width: 80%;"></div>
                </div>
            </div>

            <div class="skill-bar-wrapper">
                <div class="skill-info">
                    <span>PHP / SQLite</span>
                    <span>75%</span>
                </div>
                <div class="skill-progress-bg">
                    <div class="skill-progress-bar" style="width: 75%;"></div>
                </div>
            </div>

            <div class="skill-bar-wrapper">
                <div class="skill-info">
                    <span>Python / Flask</span>
                    <span>70%</span>
                </div>
                <div class="skill-progress-bg">
                    <div class="skill-progress-bar" style="width: 70%;"></div>
                </div>
            </div>
        </div>
    </div>
</section>

<?php
include 'includes/footer.php';
?>
