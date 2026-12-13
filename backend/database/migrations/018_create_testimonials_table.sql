CREATE TABLE IF NOT EXISTS testimonials (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    client_name VARCHAR(255) NOT NULL,
    designation VARCHAR(255) NULL,
    company VARCHAR(255) NULL,
    content TEXT NOT NULL,
    rating INT NOT NULL DEFAULT 5,
    avatar_media_id INT UNSIGNED NULL,
    avatar_url VARCHAR(500) NULL,
    status ENUM('draft', 'published', 'archived') NOT NULL DEFAULT 'published',
    sort_order INT NOT NULL DEFAULT 0,
    is_featured BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (avatar_media_id) REFERENCES media(id) ON DELETE SET NULL,
    INDEX idx_testimonial_status (status),
    INDEX idx_testimonial_sort (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

