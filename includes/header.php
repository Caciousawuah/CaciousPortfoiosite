<?php
// Get the current script name to determine the active tab
$current_page = basename($_SERVER['SCRIPT_NAME']);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo isset($page_title) ? htmlspecialchars($page_title) : 'Cacious Portfolio - Home'; ?></title>
    <!-- FAVICON -->
    <link rel="icon" href="static/multimedia/favicon.png">
    <!-- FONT AWESOME (For Icons) -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <!-- CSS -->
    <link rel="stylesheet" href="static/css/style.css">
    <script>window.PORTFOLIO_PHP_MODE = true;</script>
</head>
<body>

<header>
    <nav class="navbar">
        <a href="index.php" class="logo" style="text-decoration: none;">Cacious.</a>
        <div class="menu-toggle" id="menuToggle">☰</div>
        <ul class="nav-links" id="navMenu">
            <li><a href="index.php" class="<?php echo ($current_page == 'index.php' || $current_page == '') ? 'active' : ''; ?>">Home</a></li>
            <li><a href="about.php" class="<?php echo ($current_page == 'about.php') ? 'active' : ''; ?>">About</a></li>
            <li><a href="projects.php" class="<?php echo ($current_page == 'projects.php') ? 'active' : ''; ?>">Projects</a></li>
            <li><a href="multimedia.php" class="<?php echo ($current_page == 'multimedia.php') ? 'active' : ''; ?>">Multimedia</a></li>
            <li><a href="contact.php" class="<?php echo ($current_page == 'contact.php') ? 'active' : ''; ?>">Contact</a></li>
        </ul>
        <a href="https://github.com/Caciousawuah" target="_blank" rel="noopener noreferrer" class="nav-github">
            <i class="fab fa-github"></i> @Caciousawuah
        </a>
    </nav>
</header>
