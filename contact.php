<?php
// Initialize database connection
require_once __DIR__ . '/includes/db.php';

// Handle AJAX POST submissions
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    header('Content-Type: application/json');
    
    // Get raw input stream
    $inputRaw = file_get_contents('php://input');
    $data = json_decode($inputRaw, true);
    
    if (!$data) {
        // Fallback to standard form post
        $data = $_POST;
    }
    
    $name = trim($data['name'] ?? '');
    $email = trim($data['email'] ?? '');
    $message = trim($data['message'] ?? '');
    
    if (empty($name) || empty($email) || empty($message)) {
        http_response_code(400);
        echo json_encode(['error' => 'Missing required fields.']);
        exit;
    }
    
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(['error' => 'Please enter a valid email address.']);
        exit;
    }
    
    try {
        $stmt = $db->prepare("INSERT INTO contacts (name, email, message) VALUES (:name, :email, :message)");
        $stmt->execute([
            ':name' => $name,
            ':email' => $email,
            ':message' => $message
        ]);
        
        echo json_encode(['success' => 'Message sent successfully!']);
        exit;
    } catch (PDOException $e) {
        error_log("Database insertion failed: " . $e->getMessage());
        http_response_code(500);
        echo json_encode(['error' => 'An error occurred while saving your message. Please try again.']);
        exit;
    }
}

// GET requests: Render the page
$page_title = "Cacious Portfolio - Contact";
include 'includes/header.php';
?>

<section class="content">
    <div class="section-header">
        <h2>Get In Touch</h2>
        <div class="bar"></div>
        <p class="section-desc">Have a question, feedback, or a project collaboration idea? Drop a message below!</p>
    </div>
    
    <div class="contact-container">
        <form class="contact-form" id="contactForm">
            <input type="text" id="nameInput" placeholder="Your Name" required>
            <input type="email" id="emailInput" placeholder="Your Email" required>
            <textarea id="messageInput" placeholder="Your Message" required></textarea>
            <button type="submit">Send Message <i class="fas fa-paper-plane" style="margin-left: 8px;"></i></button>
            <div id="successMessage" class="success-message">Thank you! Your message has been sent.</div>
            <div id="errorMessage" class="success-message" style="color: #ef4444;"></div>
        </form>

        <div class="social-section">
            <h3>Connect With Me</h3>
            <div class="social-links-container">
                <a href="https://github.com/Caciousawuah" class="social-link" title="GitHub" target="_blank" rel="noopener noreferrer">
                    <i class="fab fa-github"></i>
                </a>
                <a href="https://www.linkedin.com/in/awuah-cacious-857bb8279" class="social-link" title="LinkedIn" target="_blank" rel="noopener noreferrer">
                    <i class="fab fa-linkedin-in"></i>
                </a>
                <a href="https://www.facebook.com/share/1DDdsTGLj2/" class="social-link" title="Facebook" target="_blank" rel="noopener noreferrer">
                    <i class="fab fa-facebook-f"></i>
                </a>
                <a href="mailto:caciousawuah678@gmail.com" class="social-link" title="Email">
                    <i class="fas fa-envelope"></i>
                </a>
            </div>
        </div>
    </div>
</section>

<?php
include 'includes/footer.php';
?>
