CREATE TABLE IF NOT EXISTS navigation_items (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    parent_id INT UNSIGNED NULL,
    menu_location ENUM('header', 'footer_services', 'footer_company', 'mobile') NOT NULL DEFAULT 'header',
    label VARCHAR(100) NOT NULL,
    url VARCHAR(255) NOT NULL,
    target ENUM('_self', '_blank') NOT NULL DEFAULT '_self',
    sort_order INT NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (parent_id) REFERENCES navigation_items(id) ON DELETE CASCADE,
    INDEX idx_nav_location (menu_location),
    INDEX idx_nav_parent (parent_id),
    INDEX idx_nav_sort (sort_order),
    INDEX idx_nav_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
