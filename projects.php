<?php
$page_title = "Cacious Portfolio - GitHub & Featured Projects";
include 'includes/header.php';
?>

<section class="content">
    <div class="section-header">
        <h2>My GitHub &amp; Portfolio Projects</h2>
        <div class="bar"></div>
        <p class="section-desc">All 12 repositories from <a href="https://github.com/Caciousawuah" target="_blank" rel="noopener noreferrer" style="color: var(--primary-color); text-decoration: none; font-weight: 700;">github.com/Caciousawuah</a> alongside active engineering builds.</p>
    </div>

    <div class="project-controls">
        <div class="filter-pills">
            <button type="button" class="filter-pill active" data-filter="all">All Projects</button>
            <button type="button" class="filter-pill" data-filter="featured">Featured</button>
            <button type="button" class="filter-pill" data-filter="webapp">Web Apps</button>
            <button type="button" class="filter-pill" data-filter="quiz">Quiz Platforms</button>
            <button type="button" class="filter-pill" data-filter="academic">Academic &amp; Tools</button>
            <button type="button" class="filter-pill" data-filter="progress">In Progress</button>
        </div>
        <div class="project-search-wrap">
            <input type="search" id="projectSearch" class="search-input" placeholder="Search projects or tech...">
            <button type="button" id="syncGithubBtn" class="btn-outline">
                <i class="fas fa-sync-alt"></i> Sync GitHub
            </button>
        </div>
    </div>

    <p id="syncStatus" class="sync-status">Showing all 12 GitHub repositories from @Caciousawuah + portfolio projects.</p>

    <div class="projects-grid" id="projectsGrid"></div>
</section>

<?php
include 'includes/footer.php';
?>
