<?php

declare(strict_types=1);

namespace App\Utils;

/**
 * Standard Pagination Calculation Utility
 */
class Paginator
{
    private int $page;
    private int $perPage;
    private int $totalItems;
    private int $totalPages;
    private int $offset;

    public function __construct(int $page = 1, int $perPage = 12, int $totalItems = 0)
    {
        $this->page = max(1, $page);
        $this->perPage = min(100, max(1, $perPage));
        $this->totalItems = max(0, $totalItems);
        $this->totalPages = $this->totalItems > 0 ? (int)ceil($this->totalItems / $this->perPage) : 1;
        $this->offset = ($this->page - 1) * $this->perPage;
    }

    public function getPage(): int
    {
        return $this->page;
    }

    public function getPerPage(): int
    {
        return $this->perPage;
    }

    public function getTotalItems(): int
    {
        return $this->totalItems;
    }

    public function getTotalPages(): int
    {
        return $this->totalPages;
    }

    public function getOffset(): int
    {
        return $this->offset;
    }

    public function toArray(): array
    {
        return [
            'current_page' => $this->page,
            'per_page'     => $this->perPage,
            'total_items'  => $this->totalItems,
            'total_pages'  => $this->totalPages,
            'has_next'     => $this->page < $this->totalPages,
            'has_prev'     => $this->page > 1,
        ];
    }
}
