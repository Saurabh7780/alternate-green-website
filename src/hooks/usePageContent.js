import { useState, useEffect } from 'react';
import { apiClient } from '../api/client';

// Simple in-memory cache to prevent duplicate requests across sibling components
const pageCache = new Map();

/**
 * Custom React hook to fetch and synchronize dynamic page blocks and CMS content
 * from GET /api/v1/pages/:slug
 * 
 * @param {string} slug - Page slug (e.g. 'home', 'about', 'carbon-validation-verification', 'contact')
 * @returns {object} - { page, blocks, getBlock, getBlockContent, loading, error, reload }
 */
export function usePageContent(slug) {
  const [page, setPage] = useState(() => pageCache.get(slug) || null);
  const [loading, setLoading] = useState(() => !pageCache.has(slug));
  const [error, setError] = useState(null);

  const fetchPage = async () => {
    try {
      const res = await apiClient.get(`/api/v1/pages/${encodeURIComponent(slug)}`);
      const data = res?.data || res;
      if (data) {
        pageCache.set(slug, data);
        setPage(data);
      }
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!slug) return;
    fetchPage();
  }, [slug]);

  const allBlocks = page?.blocks || [];
  const activeBlocks = allBlocks.filter(
    (b) => b.is_active !== 0 && b.is_active !== false
  );

  /**
   * Find a block by block_type or id (from all blocks)
   */
  const getBlock = (identifier) => {
    return allBlocks.find(
      (b) => b.block_type === identifier || b.block_title?.toLowerCase() === String(identifier).toLowerCase() || String(b.id) === String(identifier)
    );
  };

  /**
   * Check if a block is active (visible)
   */
  const isBlockActive = (identifier) => {
    const b = getBlock(identifier);
    if (!b) return true;
    return b.is_active !== 0 && b.is_active !== false;
  };

  /**
   * Get parsed content of a block with fallback defaults
   */
  const getBlockContent = (identifier, defaultContent = {}) => {
    const block = getBlock(identifier);
    if (!block || !block.content) return defaultContent;

    const parsed = typeof block.content === 'string'
      ? JSON.parse(block.content || '{}')
      : block.content;

    return {
      ...defaultContent,
      ...parsed,
      // Helper normalize headline / heading / title
      heading: parsed.heading || parsed.title || parsed.headline || defaultContent.heading || defaultContent.title,
      subheading: parsed.subheading || parsed.description || parsed.text || defaultContent.subheading || defaultContent.description || defaultContent.text,
      badge: parsed.badge || parsed.eyebrow || defaultContent.badge || defaultContent.eyebrow,
      cta_text: parsed.cta_text || parsed.button_text || parsed.primary_btn_text || defaultContent.cta_text || defaultContent.button_text,
      cta_url: parsed.cta_url || parsed.button_url || parsed.primary_btn_url || defaultContent.cta_url || defaultContent.button_url,
    };
  };

  return {
    page,
    blocks: activeBlocks,
    allBlocks,
    getBlock,
    isBlockActive,
    getBlockContent,
    loading,
    error,
    reload: fetchPage,
  };
}

export default usePageContent;

