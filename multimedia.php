<?php
$mediaDir = __DIR__ . '/static/multimedia';
$manifestPath = $mediaDir . '/media.json';

function loadManifest(string $path): array {
    if (!file_exists($path)) {
        return [];
    }
    $decoded = json_decode(file_get_contents($path), true);
    return is_array($decoded) ? $decoded : [];
}

function saveManifest(string $path, array $items): void {
    file_put_contents($path, json_encode(array_values($items), JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
}

function detectTypeFromExt(string $ext): ?string {
    $ext = strtolower($ext);
    if (in_array($ext, ['jpg', 'jpeg', 'png', 'webp', 'gif'], true)) return 'image';
    if (in_array($ext, ['mp4', 'webm', 'mov', 'm4v'], true)) return 'video';
    if (in_array($ext, ['mp3', 'wav', 'ogg', 'm4a'], true)) return 'audio';
    return null;
}

// Handle POST actions (file upload, URL addition, deletion)
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    header('Content-Type: application/json');
    $manifest = loadManifest($manifestPath);

    if (isset($_FILES['media_file']) && $_FILES['media_file']['error'] === UPLOAD_ERR_OK) {
        $origName = basename($_FILES['media_file']['name']);
        $ext = strtolower(pathinfo($origName, PATHINFO_EXTENSION));
        $type = detectTypeFromExt($ext);

        if (!$type) {
            http_response_code(400);
            echo json_encode(['error' => 'Unsupported media format.']);
            exit;
        }

        $safeBase = preg_replace('/[^a-zA-Z0-9_-]/', '_', pathinfo($origName, PATHINFO_FILENAME));
        $targetName = $safeBase . '_' . time() . '.' . $ext;
        $targetPath = $mediaDir . '/' . $targetName;

        if (!move_uploaded_file($_FILES['media_file']['tmp_name'], $targetPath)) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to store uploaded file.']);
            exit;
        }

        $title = trim($_POST['title'] ?? '') ?: str_replace(['_', '-'], ' ', $safeBase);
        $description = trim($_POST['description'] ?? '') ?: 'Uploaded media file.';

        array_unshift($manifest, [
            'id' => 'srv-' . uniqid(),
            'title' => $title,
            'type' => $type,
            'src' => 'static/multimedia/' . $targetName,
            'description' => $description,
            'sourceLabel' => 'Uploaded File',
            'storage' => 'server'
        ]);
        saveManifest($manifestPath, $manifest);
        echo json_encode(['success' => true]);
        exit;
    }

    $json = json_decode(file_get_contents('php://input'), true) ?: [];
    $action = $json['action'] ?? '';

    if ($action === 'add_url') {
        $src = trim($json['src'] ?? '');
        if ($src === '') {
            http_response_code(400);
            echo json_encode(['error' => 'Missing media URL or path.']);
            exit;
        }
        $type = in_array($json['type'] ?? '', ['image', 'video', 'audio'], true) ? $json['type'] : 'image';
        array_unshift($manifest, [
            'id' => 'url-' . uniqid(),
            'title' => trim($json['title'] ?? '') ?: 'Linked Media',
            'type' => $type,
            'src' => $src,
            'description' => trim($json['description'] ?? '') ?: 'Added via URL or local path.',
            'sourceLabel' => 'Linked Media',
            'storage' => 'server'
        ]);
        saveManifest($manifestPath, $manifest);
        echo json_encode(['success' => true]);
        exit;
    }

    if ($action === 'delete') {
        $id = $json['id'] ?? '';
        $src = $json['src'] ?? '';
        $manifest = array_filter($manifest, fn($item) => ($item['id'] ?? '') !== $id);
        saveManifest($manifestPath, $manifest);

        if (str_starts_with($src, 'static/multimedia/')) {
            $candidate = realpath(__DIR__ . '/' . $src);
            $realMediaDir = realpath($mediaDir);
            if ($candidate && $realMediaDir && str_starts_with($candidate, $realMediaDir . DIRECTORY_SEPARATOR)) {
                $base = basename($candidate);
                if (!in_array($base, ['favicon.png', 'profile.jpg', 'profile.png', 'developer-avatar.jpg', 'CaciousBibleQuiz.jpeg', 'media.json'], true)) {
                    @unlink($candidate);
                }
            }
        }
        echo json_encode(['success' => true]);
        exit;
    }

    http_response_code(400);
    echo json_encode(['error' => 'Invalid request.']);
    exit;
}

// Auto-discover any extra files dropped directly into static/multimedia/
$manifestItems = loadManifest($manifestPath);
$knownSrcs = array_column($manifestItems, 'src');
if (is_dir($mediaDir)) {
    foreach (scandir($mediaDir) as $file) {
        if ($file === '.' || $file === '..' || $file === 'favicon.png' || $file === 'media.json') continue;
        $ext = pathinfo($file, PATHINFO_EXTENSION);
        $type = detectTypeFromExt($ext);
        $relSrc = 'static/multimedia/' . $file;
        if ($type && !in_array($relSrc, $knownSrcs, true)) {
            $manifestItems[] = [
                'id' => 'folder-' . md5($file),
                'title' => ucwords(str_replace(['_', '-'], ' ', pathinfo($file, PATHINFO_FILENAME))),
                'type' => $type,
                'src' => $relSrc,
                'description' => 'Loaded directly from static/multimedia folder.',
                'sourceLabel' => 'Folder Asset',
                'storage' => 'server'
            ];
        }
    }
}

$page_title = "Cacious Portfolio - Multimedia Studio";
include 'includes/header.php';
?>

<script>
window.SERVER_MEDIA_ITEMS = <?php echo json_encode(array_values($manifestItems), JSON_UNESCAPED_SLASHES); ?>;
</script>

<section class="content">
    <div class="section-header">
        <h2>Multimedia Gallery &amp; Studio</h2>
        <div class="bar"></div>
        <p class="section-desc">Upload new pictures, videos, or audio anytime directly to your portfolio server folder (<code>static/multimedia/</code>).</p>
    </div>

    <!-- DYNAMIC UPLOAD & MEDIA LOADER PANEL -->
    <div class="media-upload-panel">
        <div class="media-panel-header">
            <h3><i class="fas fa-cloud-upload-alt" style="color: var(--primary-color); margin-right: 10px;"></i>Add Pictures &amp; Videos Anytime</h3>
            <div class="media-mode-tabs">
                <button type="button" id="tabUploadBtn" class="filter-pill active">Upload Files</button>
                <button type="button" id="tabUrlBtn" class="filter-pill">Add URL / Folder Path</button>
            </div>
        </div>

        <div id="uploadFilePane">
            <div class="media-form-row">
                <input type="text" id="mediaTitleInput" class="media-input" placeholder="Optional title (e.g. Project Demo Video)">
                <input type="text" id="mediaDescInput" class="media-input" placeholder="Optional short description...">
            </div>
            <div class="dropzone" id="mediaDropzone">
                <i class="fas fa-photo-video"></i>
                <h4>Drag &amp; Drop Pictures, Videos, or Audio Here</h4>
                <p>Or click to browse from your computer (JPG, PNG, WEBP, MP4, WEBM, MP3) — saved directly to your website.</p>
                <input type="file" id="mediaFileInput" accept="image/*,video/*,audio/*" multiple hidden>
            </div>
        </div>

        <div id="addUrlPane" style="display: none;">
            <form id="mediaUrlForm">
                <div class="media-form-row">
                    <input type="text" id="mediaUrlInput" class="media-input" placeholder="Image/Video URL or relative path (e.g. static/multimedia/demo.mp4)" required>
                    <select id="mediaUrlType" class="media-input" style="max-width: 170px;">
                        <option value="auto">Auto-Detect</option>
                        <option value="image">Picture</option>
                        <option value="video">Video</option>
                        <option value="audio">Audio</option>
                    </select>
                </div>
                <div class="media-form-row">
                    <input type="text" id="mediaUrlTitle" class="media-input" placeholder="Title (e.g. Campus Tech Event)">
                    <input type="text" id="mediaUrlDesc" class="media-input" placeholder="Short description">
                    <button type="submit" class="btn" style="border-radius: 12px; padding: 12px 24px;">Add to Gallery</button>
                </div>
            </form>
        </div>
    </div>

    <!-- GALLERY FILTER BAR -->
    <div class="media-toolbar">
        <div class="filter-pills">
            <button type="button" class="filter-pill active" data-media-filter="all">All Media</button>
            <button type="button" class="filter-pill" data-media-filter="image">Pictures</button>
            <button type="button" class="filter-pill" data-media-filter="video">Videos</button>
            <button type="button" class="filter-pill" data-media-filter="audio">Audio</button>
        </div>
        <span id="mediaCountBadge" class="repo-date">0 items</span>
    </div>

    <!-- DYNAMIC MEDIA GRID -->
    <div class="media-grid" id="mediaGalleryGrid"></div>
</section>

<!-- LIGHTBOX MODAL -->
<div class="lightbox-modal" id="mediaLightbox">
    <div class="lightbox-content">
        <button type="button" class="lightbox-close" id="lightboxClose" aria-label="Close Preview">&times;</button>
        <h3 id="lightboxTitle" style="margin-bottom: 14px;">Media Preview</h3>
        <div class="lightbox-media-wrap" id="lightboxMediaWrap"></div>
    </div>
</div>

<?php
include 'includes/footer.php';
?>
