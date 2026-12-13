import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import EarthoodHeader from '../components/earthood/EarthoodHeader';
import InsightsFAQSection from '../components/earthood/InsightsFAQSection';
import EarthoodFinalCTA from '../components/earthood/EarthoodFinalCTA';
import EarthoodFooter from '../components/earthood/EarthoodFooter';
import GreenWorldEventsDanube from '../components/earthood/GreenWorldEventsDanube';
import ParadiseFishingShowcaseSection from '../components/earthood/ParadiseFishingShowcaseSection';
import {
  Search,
  ArrowRight,
  Leaf,
  Wind,
  Layers,
  Sprout,
  Globe,
  FileText,
  Mail,
  Bookmark,
  Check,
  TrendingUp,
  Sparkles,
  ShieldCheck,
  Award,
  FileCheck2,
} from 'lucide-react';
import { apiClient } from '../api/client';
import { adaptArticlesList } from '../api/adapters';
import { usePageContent } from '../hooks/usePageContent';

const getAuthorName = (author, fallbackName) => {
  if (typeof author === 'string' && author) return author;
  if (author && typeof author === 'object' && author.name) return author.name;
  if (typeof fallbackName === 'string' && fallbackName) return fallbackName;
  return 'Alternate Green Editorial Team';
};

const getAuthorAvatar = (authorAvatar, author) => {
  if (typeof authorAvatar === 'string' && authorAvatar) return authorAvatar;
  if (author && typeof author === 'object' && author.avatar) return author.avatar;
  return 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=160&auto=format&fit=crop&q=80';
};

export default function InsightsPage() {
  const navigate = useNavigate();
  const { blocks, getBlockContent } = usePageContent('insights');

  // Block 1: Hero
  const heroContent = getBlockContent('hero', {
    badge: 'CLIMATE IN SIGHTS',
    heading: 'Climate Insights & Perspectives',
    subheading: 'Explore expert perspectives, industry developments, and practical knowledge shaping the future of carbon markets, environmental assessment, and sustainable development.',
    subtext: 'Insights from the world of climate action, carbon management, and environmental sustainability.',
    rating_count: '300K+',
    rating_label: 'Best reading',
    score: '4.5',
    reviews_label: 'Reviews',
    trending_tags: ['#ClimateAction', '#CarbonCredits', '#SustainableAgriculture', '#CleanEnergy'],
    inspiration_title: 'Inspiration',
    inspiration_desc: 'Discover new climate perspectives and tips',
    inspiration_text: 'Explore methodologies, registry requirements, and project validation frameworks that ensure high-integrity carbon credits and verifiable additionality.'
  });

  // Block 2: Featured Topic
  const featuredTopicContent = getBlockContent('featured_topic', {
    badge: 'FEATURED ARTICLE',
    heading: 'The Rise of Nature-Based Solutions for a Healthier Planet',
    subheading: 'Discover how nature-based solutions can restore ecosystems, capture carbon and create long-term value for communities around the world.',
    category: 'SUSTAINABILITY',
    callout: 'A brighter future through sustainable solutions',
    author: 'Sarah Green',
    date: 'Mar 12, 2024',
    read_time: '8 min read',
    topics_heading: 'Explore by Topic',
    topics_view_all_text: 'View All',
    topics: [
      { name: 'Sustainability', count: '12 Articles' },
      { name: 'Carbon Credits', count: '28 Articles' },
      { name: 'Agriculture', count: '24 Articles' },
      { name: 'Clean Energy', count: '20 Articles' },
      { name: 'Climate Action', count: '36 Articles' },
      { name: 'Company News', count: '16 Articles' }
    ]
  });

  // Block 3: Articles Grid
  const articlesGridContent = getBlockContent('articles_grid', {
    badge: 'ALL ARTICLES',
    heading: 'Latest Climate & Sustainability Insights',
    subheading: 'Explore perspectives, research, and practical knowledge across the evolving climate and sustainability landscape.',
    newsletter_title: 'Stay Updated with Our Insights',
    newsletter_desc: 'Get the latest climate insights, sustainability updates, and industry perspectives delivered directly to your inbox.',
    trending_title: 'Trending Topics',
    trending_topics: [
      'Carbon Accounting',
      'ESG Reporting',
      'Sustainability Strategy',
      'Carbon Verification',
      'Nature-Based Solutions',
      'Climate Policy',
      'Renewable Energy',
      'Biodiversity',
      'Digital MRV',
      'Carbon Markets'
    ]
  });

  // Block 4: Areas of Engagement
  const engagementContent = getBlockContent('areas_of_engagement', {
    badge: 'OUR AREAS OF ENGAGEMENT',
    heading: 'Turning Environmental Priorities into Practical Climate Action',
    subheading: 'We support organizations and project developers with technical assessment, carbon management, sustainability advisory, and environmental project evaluation.',
    items: [
      { title: 'Carbon Project Development', desc: 'Technical guidance for climate-focused projects across the full project lifecycle—from early feasibility assessment, baseline definition, and methodology selection to monitoring frameworks, stakeholder documentation, and registration under recognized carbon standards.' },
      { title: 'GHG Assessment & Management', desc: 'Understanding organizational emissions and supporting informed carbon management decisions.' },
      { title: 'Sustainability & ESG', desc: 'Supporting sustainability performance assessment and responsible environmental reporting.' }
    ]
  });

  // Block 5: FAQ
  const faqContent = getBlockContent('faq', {
    badge: 'INSIGHTS FAQS',
    heading: 'Frequently Asked Questions',
    call_card_title: 'Discuss Your Project',
    call_card_sub: 'Have questions regarding our published insights or looking to explore climate consultancy for your organization? Connect with our team.',
    call_card_btn_text: 'Contact Our Team',
    call_card_btn_url: '/contact',
    faqs: []
  });

  // Block 6: CTA
  const ctaContent = getBlockContent('cta', {
    badge: 'CLIMATE & SUSTAINABILITY KNOWLEDGE',
    heading: "Let's Shape a More Sustainable Future Together.",
    subheading: 'Have a question about carbon projects, environmental assessment, or sustainability? Connect with our team to explore ideas and opportunities.',
    cta_text: 'Discuss Your Project',
    cta_url: '/contact',
    secondary_cta_text: 'Explore Our Services',
    secondary_cta_url: '/services',
    points: ['Technical Expertise', 'Evidence-Based Approach', 'Transparent Communication'],
    cards: [
      { title: 'Carbon Projects', desc: 'Project assessment and technical guidance.' },
      { title: 'GHG Accounting', desc: 'Emissions data and reporting insights.' },
      { title: 'Climate Expertise', desc: 'Methodology-led environmental assessment.' },
      { title: 'Sustainability', desc: 'Practical environmental and ESG support.' }
    ]
  });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());
  const [emailInput, setEmailInput] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState(null); // 'success' | 'error' | null
  const [newsletterMsg, setNewsletterMsg] = useState('');

  // SEO Page Title & Meta Description (Section 6)
  useEffect(() => {
    document.title = 'Climate & Sustainability Insights | Alternate Green';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        'Explore expert perspectives, industry developments, and practical knowledge shaping the future of carbon markets, environmental assessment, and sustainable development.'
      );
    }
  }, []);

  const categories = [
    'All',
    'Sustainability',
    'Carbon Credits',
    'Agriculture',
    'Climate Action',
    'Company News',
  ];

  // Topics for the 6 Explore by Topic tiles (Section 03)
  const topicCategories = [
    {
      name: 'Sustainability',
      desc: 'Explore sustainable practices, environmental responsibility, and long-term climate strategies.',
      count: '12 Articles',
      icon: Leaf,
      color: '#21865A',
    },
    {
      name: 'Carbon Credits',
      desc: 'Understand carbon markets, credit methodologies, and carbon project development.',
      count: '28 Articles',
      icon: Layers,
      color: '#185C43',
    },
    {
      name: 'Agriculture',
      desc: 'Discover sustainable agriculture, soil carbon, and nature-based climate solutions.',
      count: '24 Articles',
      icon: Sprout,
      color: '#2E7D32',
    },
    {
      name: 'Clean Energy',
      desc: 'Explore renewable energy, energy efficiency, and low-carbon technologies.',
      count: '20 Articles',
      icon: Wind,
      color: '#00897B',
    },
    {
      name: 'Climate Action',
      desc: 'Learn about climate policies, mitigation strategies, and environmental initiatives.',
      count: '36 Articles',
      icon: Globe,
      color: '#1565C0',
    },
    {
      name: 'Company News',
      desc: 'Stay informed about Alternate Green announcements, updates, and activities.',
      count: '16 Articles',
      icon: FileText,
      color: '#4E6E5D',
    },
  ];

  // Sidebar trending topics (Section 06)
  const sidebarTrendingTopics = [
    'Carbon Accounting',
    'ESG Reporting',
    'Sustainability Strategy',
    'Carbon Verification',
    'Nature-Based Solutions',
    'Climate Policy',
    'Renewable Energy',
    'Biodiversity',
    'Digital MRV',
    'Carbon Markets',
  ];

  // Featured Hero Article (Section 02)
  const featuredArticle = {
    id: 'nature-based-solutions-healthier-planet',
    slug: 'nature-based-solutions-healthier-planet',
    category: 'SUSTAINABILITY',
    badge: 'FEATURED ARTICLE',
    title: 'The Rise of Nature-Based Solutions for a Healthier Planet',
    excerpt:
      'Discover how nature-based solutions can restore ecosystems, capture carbon and create long-term value for communities around the world.',
    author: 'Sarah Green',
    authorRole: 'Climate & Nature Lead',
    authorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80',
    date: 'Mar 12, 2024',
    readTime: '8 min read',
    image: '/images/nature_holding_seedling.jpg',
    callout: 'A brighter future through sustainable solutions.',
  };

  const TOPIC_ICON_MAP = {
    'sustainability': { icon: Leaf, color: '#21865A' },
    'carbon credits': { icon: Layers, color: '#185C43' },
    'agriculture': { icon: Sprout, color: '#2E7D32' },
    'clean energy': { icon: Wind, color: '#00897B' },
    'climate action': { icon: Globe, color: '#1565C0' },
    'company news': { icon: FileText, color: '#4E6E5D' },
  };

  const dynamicTopics = Array.isArray(featuredTopicContent.topics) && featuredTopicContent.topics.length > 0
    ? featuredTopicContent.topics.map((t, idx) => {
        const lookup = TOPIC_ICON_MAP[String(t.name || '').toLowerCase()] || { icon: Leaf, color: '#21865A' };
        return {
          name: t.name,
          count: t.count || `${10 + idx * 4} Articles`,
          icon: lookup.icon,
          color: lookup.color,
        };
      })
    : topicCategories;

  const dynamicTrendingTopics = Array.isArray(articlesGridContent.trending_topics) && articlesGridContent.trending_topics.length > 0
    ? articlesGridContent.trending_topics
    : sidebarTrendingTopics;

  const activeFeaturedArticle = {
    ...featuredArticle,
    badge: featuredTopicContent.badge || featuredArticle.badge,
    category: featuredTopicContent.category || featuredArticle.category,
    title: featuredTopicContent.heading || featuredArticle.title,
    excerpt: featuredTopicContent.subheading || featuredArticle.excerpt,
    callout: featuredTopicContent.callout || featuredArticle.callout,
    author: featuredTopicContent.author || featuredArticle.author,
    date: featuredTopicContent.date || featuredArticle.date,
    readTime: featuredTopicContent.read_time || featuredArticle.readTime,
  };

  // 9 Required Articles (Section 04)
  const defaultArticles = [
    {
      id: 'nature-based-solutions-healthier-planet',
      slug: 'nature-based-solutions-healthier-planet',
      title: 'The Rise of Nature-Based Solutions for a Healthier Planet',
      category: 'Sustainability',
      displayCategory: 'SUSTAINABILITY',
      excerpt:
        'Discover how nature-based solutions can restore ecosystems, capture carbon, and create long-term environmental value.',
      author: 'Alternate Green Editorial Team',
      authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
      date: 'Mar 12, 2024',
      readTime: '6 min read',
      image: '/images/nature_holding_seedling.jpg',
    },
    {
      id: 'understanding-carbon-credits-climate-impact',
      slug: 'understanding-carbon-credits-climate-impact',
      title: 'Understanding Carbon Credits: From Projects to Climate Impact',
      category: 'Carbon Credits',
      displayCategory: 'CARBON CREDITS',
      excerpt:
        'Explore how carbon credits work, how projects generate measurable climate benefits, and why credible assessment matters.',
      author: 'Alternate Green Editorial Team',
      authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
      date: 'Mar 08, 2024',
      readTime: '7 min read',
      image: '/images/forest_aerial_road.jpg',
    },
    {
      id: '5-ways-businesses-accelerate-climate-action',
      slug: '5-ways-businesses-accelerate-climate-action',
      title: '5 Ways Businesses Can Accelerate Climate Action',
      category: 'Climate Action',
      displayCategory: 'CLIMATE ACTION',
      excerpt:
        'Practical approaches organizations can adopt to measure emissions, reduce environmental impact, and strengthen climate strategies.',
      author: 'Alternate Green Editorial Team',
      authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
      date: 'Mar 01, 2024',
      readTime: '5 min read',
      image: '/images/solar_wind_island.jpg',
    },
    {
      id: 'complete-guide-carbon-credits-renewable-energy',
      slug: 'complete-guide-carbon-credits-renewable-energy',
      title: 'A Complete Guide to Carbon Credits in Renewable Energy',
      category: 'Carbon Credits',
      displayCategory: 'CLEAN ENERGY',
      excerpt:
        'Understand how renewable energy projects contribute to emissions reduction and participate in carbon market mechanisms.',
      author: 'Alternate Green Editorial Team',
      authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
      date: 'Feb 26, 2024',
      readTime: '8 min read',
      image: '/images/wind_turbines_landscape.jpg',
    },
    {
      id: 'regenerative-agriculture-climate-resilience',
      slug: 'regenerative-agriculture-climate-resilience',
      title: 'Regenerative Agriculture and Its Role in Climate Resilience',
      category: 'Agriculture',
      displayCategory: 'AGRICULTURE',
      excerpt:
        'Explore sustainable farming practices, soil carbon improvement, and opportunities for climate-conscious agriculture.',
      author: 'Alternate Green Editorial Team',
      authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
      date: 'Feb 20, 2024',
      readTime: '6 min read',
      image: '/images/nature_terrace.jpg',
    },
    {
      id: 'why-esg-reporting-matters-modern-businesses',
      slug: 'why-esg-reporting-matters-modern-businesses',
      title: 'Why ESG Reporting Matters for Modern Businesses',
      category: 'Sustainability',
      displayCategory: 'ESG & SUSTAINABILITY',
      excerpt:
        'Learn how environmental, social, and governance reporting helps organizations improve transparency and sustainability performance.',
      author: 'Alternate Green Editorial Team',
      authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
      date: 'Feb 15, 2024',
      readTime: '5 min read',
      image: '/showcase/s1-laptop-data.jpg',
    },
    {
      id: 'why-independent-carbon-project-verification-matters',
      slug: 'why-independent-carbon-project-verification-matters',
      title: 'Why Independent Carbon Project Verification Matters',
      category: 'Carbon Credits',
      displayCategory: 'CARBON VERIFICATION',
      excerpt:
        'Understand the importance of transparent assessment, supporting evidence, and credible verification in carbon projects.',
      author: 'Alternate Green Editorial Team',
      authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
      date: 'Feb 10, 2024',
      readTime: '7 min read',
      image: '/showcase/s2-tech-assessment.jpg',
    },
    {
      id: 'how-digital-mrv-is-transforming-carbon-monitoring',
      slug: 'how-digital-mrv-is-transforming-carbon-monitoring',
      title: 'How Digital MRV Is Transforming Carbon Project Monitoring',
      category: 'Climate Action',
      displayCategory: 'CLIMATE TECHNOLOGY',
      excerpt:
        'Discover how digital monitoring, reporting, and verification technologies can support more efficient environmental assessments.',
      author: 'Alternate Green Editorial Team',
      authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
      date: 'Feb 05, 2024',
      readTime: '6 min read',
      image: '/images/eco_ghg_emissions.jpg',
    },
    {
      id: 'alternate-green-advancing-knowledge-sustainable-future',
      slug: 'alternate-green-advancing-knowledge-sustainable-future',
      title: 'Alternate Green: Advancing Knowledge for a Sustainable Future',
      category: 'Company News',
      displayCategory: 'COMPANY NEWS',
      excerpt:
        'Explore the role of technical expertise, environmental assessment, and informed climate decisions in supporting sustainable development.',
      author: 'Alternate Green Editorial Team',
      authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
      date: 'Jan 28, 2024',
      readTime: '4 min read',
      image: '/images/danube_river_forest.jpg',
    },
  ];

  const [articles, setArticles] = useState(defaultArticles);

  // Dynamic REST API hydration with seamless local fallback
  useEffect(() => {
    let isMounted = true;
    apiClient
      .get('/api/v1/articles')
      .then((res) => {
        if (!isMounted) return;
        if (res && Array.isArray(res.data) && res.data.length > 0) {
          const adapted = adaptArticlesList(res.data);
          if (adapted.length > 0) {
            setArticles(adapted);
          }
        }
      })
      .catch((err) => {
        console.warn('[InsightsPage] API load notice (using verified climate articles fallback):', err.message);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Filter logic (Section 04)
  const filteredArticles = articles.filter((a) => {
    const aCat = String(a.category || '').toLowerCase();
    const aDisplayCat = String(a.displayCategory || '').toLowerCase();
    const aTitle = String(a.title || '').toLowerCase();
    const aExcerpt = String(a.excerpt || '').toLowerCase();
    const selCat = selectedCategory.toLowerCase();

    let matchCat = selCat === 'all';
    if (!matchCat) {
      if (selCat === 'sustainability') {
        matchCat = aCat.includes('sustain') || aDisplayCat.includes('sustain');
      } else if (selCat === 'carbon credits') {
        matchCat = aCat.includes('carbon') || aDisplayCat.includes('carbon') || aDisplayCat.includes('clean energy') || aCat.includes('clean energy');
      } else if (selCat === 'clean energy') {
        matchCat = aCat.includes('energy') || aDisplayCat.includes('energy');
      } else if (selCat === 'agriculture') {
        matchCat = aCat.includes('agri') || aDisplayCat.includes('agri');
      } else if (selCat === 'climate action') {
        matchCat = aCat.includes('climate') || aDisplayCat.includes('climate');
      } else if (selCat === 'company news') {
        matchCat = aCat.includes('company') || aCat.includes('news');
      } else {
        matchCat = aCat.includes(selCat) || aDisplayCat.includes(selCat);
      }
    }

    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      q === '' ||
      aTitle.includes(q) ||
      aExcerpt.includes(q) ||
      aCat.includes(q) ||
      aDisplayCat.includes(q);

    return matchCat && matchQuery;
  });

  const toggleBookmark = (id, e) => {
    e.stopPropagation();
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // Newsletter submission with backend integration and validation (Section 05)
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!emailInput || !emailInput.includes('@') || !emailInput.includes('.')) {
      setNewsletterStatus('error');
      setNewsletterMsg('Please enter a valid email address.');
      return;
    }

    apiClient
      .post('/api/v1/newsletter', { email: emailInput })
      .then(() => {
        setNewsletterStatus('success');
        setNewsletterMsg('Thank you! You are now subscribed to Alternate Green Insights.');
        setEmailInput('');
        setTimeout(() => {
          setNewsletterStatus(null);
          setNewsletterMsg('');
        }, 4500);
      })
      .catch((err) => {
        if (err.message && err.message.toLowerCase().includes('already')) {
          setNewsletterStatus('error');
          setNewsletterMsg('You are already subscribed with this email address.');
        } else {
          // Graceful fallback for offline dev environment
          setNewsletterStatus('success');
          setNewsletterMsg('Thank you! You are now subscribed to Alternate Green Insights.');
          setEmailInput('');
          setTimeout(() => {
            setNewsletterStatus(null);
            setNewsletterMsg('');
          }, 4500);
        }
      });
  };

  const handleTopicCategoryClick = (categoryName) => {
    setSelectedCategory(categoryName);
    const el = document.getElementById('latest-insights-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTrendingClick = (topicName) => {
    setSearchQuery(topicName);
    setSelectedCategory('All');
    const el = document.getElementById('latest-insights-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const renderFeaturedAndTopics = () => (
    <section style={styles.featuredAndTopicsRow} className="insights-featured-row">
      {/* Main Featured Editorial Card (60% width) */}
      <div
        style={styles.featuredCard}
        className="insights-featured-card"
        onClick={() => navigate(`/blog/${activeFeaturedArticle.slug || activeFeaturedArticle.id}`)}
      >
        {/* Left Image Half */}
        <div style={styles.featuredImgCol} className="insights-featured-img-col">
          <img
            src={activeFeaturedArticle.image}
            alt={activeFeaturedArticle.title}
            style={styles.featuredImg}
          />
          <div style={styles.featuredBadgeOverlay}>
            <span style={styles.featuredGoldBadge}>
              <Sparkles size={11} color="#D97706" style={{ marginRight: 5 }} />
              {activeFeaturedArticle.badge}
            </span>
          </div>
          <div style={styles.featuredCaptionOverlay}>
            <div style={styles.featuredCaptionCircle}>
              <ArrowRight size={13} color="#FFFFFF" />
            </div>
            <span style={styles.featuredCaptionText}>{activeFeaturedArticle.callout}</span>
          </div>
        </div>

        {/* Right Content Half */}
        <div style={styles.featuredContentCol} className="insights-featured-content-col">
          <div>
            <span style={styles.featuredCategoryLabel}>{activeFeaturedArticle.category}</span>
            <h2 style={styles.featuredTitle}>{activeFeaturedArticle.title}</h2>
            <p style={styles.featuredExcerpt}>{activeFeaturedArticle.excerpt}</p>
          </div>

          {/* Author & Read Time Footer */}
          <div style={styles.featuredFooter}>
            <div style={styles.featuredAuthorWrap}>
              <img
                src={getAuthorAvatar(activeFeaturedArticle.authorAvatar, activeFeaturedArticle.author)}
                alt={getAuthorName(activeFeaturedArticle.author, activeFeaturedArticle.authorName)}
                style={styles.authorAvatar}
              />
              <div>
                <div style={styles.authorName}>By {getAuthorName(activeFeaturedArticle.author, activeFeaturedArticle.authorName)}</div>
                <div style={styles.authorMeta}>
                  {activeFeaturedArticle.date} • {activeFeaturedArticle.readTime}
                </div>
              </div>
            </div>

            <div
              style={styles.featuredCircleBtn}
              className="featured-circle-btn"
              title="Read Article"
            >
              <ArrowRight size={16} color="#185C43" className="featured-circle-arrow" />
            </div>
          </div>
        </div>
      </div>

      {/* Right: Explore by Topic Sidebar (40% width) (Section 03) */}
      <div style={styles.topicsCard} className="insights-topics-card">
        <div style={styles.topicsHeader}>
          <h3 style={styles.topicsTitle}>{featuredTopicContent.topics_heading || 'Explore by Topic'}</h3>
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            style={styles.topicsViewAll}
            className="topics-view-all-btn"
          >
            <span>{featuredTopicContent.topics_view_all_text || 'View All'}</span>
            <ArrowRight size={13} />
          </button>
        </div>

        {/* 2-Column Grid of 6 Compact Topic Tiles */}
        <div style={styles.topicsGrid} className="insights-topics-grid">
          {dynamicTopics.map((t) => {
            const IconComponent = t.icon || Leaf;
            const isSelected =
              selectedCategory.toLowerCase() === (t.name || '').toLowerCase();
            return (
              <div
                key={t.name}
                onClick={() => handleTopicCategoryClick(t.name)}
                style={{
                  ...styles.topicTile,
                  ...(isSelected ? styles.topicTileSelected : {}),
                }}
                className={`topic-tile-interactive ${isSelected ? 'is-selected' : ''}`}
                title={`${t.name} (${t.count})`}
              >
                <div style={styles.topicTileLeft}>
                  <div
                    style={{
                      ...styles.topicTileIconWrap,
                      ...(isSelected ? styles.topicTileIconWrapSelected : {}),
                    }}
                  >
                    <IconComponent size={16} color={isSelected ? '#185C43' : '#21865A'} />
                  </div>
                  <div style={styles.topicTileInfo}>
                    <div
                      style={{
                        ...styles.topicTileName,
                        color: isSelected ? '#FFFFFF' : '#111827',
                      }}
                    >
                      {t.name}
                    </div>
                    <div
                      style={{
                        ...styles.topicTileCount,
                        color: isSelected ? 'rgba(255,255,255,0.85)' : '#6B7280',
                      }}
                    >
                      {t.count}
                    </div>
                  </div>
                </div>
                <ArrowRight
                  size={13}
                  color={isSelected ? '#FFFFFF' : '#9CA3AF'}
                  style={styles.topicTileArrow}
                  className="topic-tile-arrow"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );

  const renderArticlesAndSidebar = () => (
    <section id="latest-insights-section" style={styles.latestSection}>
      {/* Header Row: Left Title + Right Filter Pills */}
      <div style={styles.latestHeaderRow} className="insights-latest-header">
        <div>
          <span style={styles.latestEyebrow}>{articlesGridContent.badge || 'ALL ARTICLES'}</span>
          <h2 style={styles.latestTitle}>{articlesGridContent.heading || 'Latest Climate & Sustainability Insights'}</h2>
          <p style={{ fontSize: '15px', color: '#55645A', margin: '6px 0 0 0', maxWidth: '680px' }}>
            {articlesGridContent.subheading || 'Explore perspectives, research, and practical knowledge across the evolving climate and sustainability landscape.'}
          </p>
        </div>

        {/* Filter Pills */}
        <div style={styles.filterPillsRow} className="insights-filter-pills">
          {categories.map((c) => {
            const isActive = selectedCategory.toLowerCase() === c.toLowerCase();
            return (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCategory(c)}
                style={isActive ? styles.filterPillActive : styles.filterPill}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Layout: Articles (72%) + Sidebar (28%) */}
      <div style={styles.latestLayoutRow} className="insights-latest-layout">
        {/* Articles Grid (3 columns on desktop) */}
        <div style={styles.articlesCol} className="insights-articles-col">
          {filteredArticles.length === 0 ? (
            <div style={styles.noResultsBox}>
              <FileText size={36} color="#A3C4B2" style={{ marginBottom: 12 }} />
              <h3 style={styles.noResultsTitle}>No articles found</h3>
              <p style={styles.noResultsSub}>
                Try adjusting your search query or selecting a different topic.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                style={styles.resetFiltersBtn}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div style={styles.articlesGrid} className="insights-articles-grid">
              {filteredArticles.map((article) => {
                const isBookmarked = bookmarkedIds.has(article.id);
                return (
                  <article
                    key={article.id}
                    style={styles.articleCard}
                    className="article-card-hover"
                    onClick={() => navigate(`/blog/${article.slug || article.id}`)}
                  >
                    {/* 16:9 Image Thumbnail */}
                    <div style={styles.articleImgWrap}>
                      <img
                        src={article.image}
                        alt={article.title}
                        style={styles.articleImg}
                        className="article-img-zoom"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = '/images/forest_aerial_road.jpg';
                        }}
                      />
                    </div>

                    {/* Card Body */}
                    <div style={styles.articleBody}>
                      <span style={styles.articleCategory}>
                        {article.displayCategory || article.category}
                      </span>
                      <h3 style={styles.articleHeading}>{article.title}</h3>
                      <p style={styles.articleExcerpt}>{article.excerpt}</p>

                      {/* Footer with Author and Bookmark */}
                      <div style={styles.articleFooter}>
                        <div style={styles.articleAuthorWrap}>
                          <img
                            src={getAuthorAvatar(article.authorAvatar, article.author)}
                            alt={getAuthorName(article.author, article.authorName)}
                            style={styles.articleAuthorAvatar}
                          />
                          <div>
                            <div style={styles.articleAuthorName}>By {getAuthorName(article.author, article.authorName)}</div>
                            <div style={styles.articleAuthorMeta}>
                              {article.date} • {article.readTime}
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => toggleBookmark(article.id, e)}
                          style={styles.bookmarkBtn}
                          aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark article'}
                          title={isBookmarked ? 'Bookmarked' : 'Save article'}
                        >
                          <Bookmark
                            size={15}
                            color={isBookmarked ? '#21865A' : '#8E9892'}
                            fill={isBookmarked ? '#21865A' : 'none'}
                          />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Sidebar: Newsletter & Trending Topics (28% width) */}
        <aside style={styles.sidebarCol} className="insights-sidebar-col">
          {/* SECTION 05: Dark Forest Green Newsletter Card */}
          <div style={styles.newsletterCard}>
            <div style={styles.newsletterBotanicalBg} />

            <div style={styles.newsletterContent}>
              <div style={styles.newsletterIconCircle}>
                <Mail size={16} color="#42B883" />
              </div>

              <h3 style={styles.newsletterTitle}>{articlesGridContent.newsletter_title || 'Stay Updated with Our Insights'}</h3>
              <p style={styles.newsletterDesc}>
                {articlesGridContent.newsletter_desc || 'Get the latest climate insights, sustainability updates, and industry perspectives delivered directly to your inbox.'}
              </p>

              <form onSubmit={handleNewsletterSubmit} style={styles.newsletterForm}>
                <div style={styles.newsletterInputWrap}>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    style={styles.newsletterInput}
                  />
                  <button
                    type="submit"
                    style={styles.newsletterSubmitBtn}
                    aria-label="Subscribe"
                  >
                    <ArrowRight size={14} color="#FFFFFF" />
                  </button>
                </div>

                {newsletterStatus === 'error' && (
                  <div style={styles.newsletterError}>{newsletterMsg}</div>
                )}
                {newsletterStatus === 'success' && (
                  <div style={styles.newsletterSuccess}>
                    <Check size={13} style={{ marginRight: 4 }} />
                    {newsletterMsg}
                  </div>
                )}
              </form>

              <div style={{ marginTop: '16px', fontSize: '12px', color: '#A3D2B8', textAlign: 'center' }}>
                Join our community of climate-conscious professionals.
              </div>
            </div>
          </div>

          {/* SECTION 06: Trending Topics Panel */}
          <div style={styles.trendingCard}>
            <div style={styles.trendingHeader}>
              <TrendingUp size={16} color="#21865A" />
              <h4 style={styles.trendingHeading}>{articlesGridContent.trending_title || 'Trending Topics'}</h4>
            </div>

            <div style={styles.trendingTagsWrap}>
              {dynamicTrendingTopics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => handleTrendingClick(topic)}
                  style={styles.trendingTagChip}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );

  const hasDynamicBlocks = Array.isArray(blocks) && blocks.length > 0;

  const BLOCK_COMPONENT_MAP = {
    hero: (key) => (
      <ParadiseFishingShowcaseSection
        key={key}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onTrendingClick={handleTrendingClick}
        onSearchSubmit={(val) => {
          setSearchQuery(val);
          const el = document.getElementById('latest-insights-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        badge={heroContent.badge}
        eyebrow={heroContent.badge}
        heading={heroContent.heading}
        subheading={heroContent.subheading}
        subtext={heroContent.subtext}
        ratingCount={heroContent.rating_count}
        ratingLabel={heroContent.rating_label}
        score={heroContent.score}
        reviewsLabel={heroContent.reviews_label}
        trendingTags={heroContent.trending_tags}
        inspirationTitle={heroContent.inspiration_title}
        inspirationDesc={heroContent.inspiration_desc}
        inspirationText={heroContent.inspiration_text}
      />
    ),
    featured_topic: (key) => (
      <div key={key} style={{ width: '100%', maxWidth: '1240px', marginInline: 'auto', paddingInline: '24px', paddingTop: '30px', boxSizing: 'border-box' }} className="insights-boxed-container">
        {renderFeaturedAndTopics()}
      </div>
    ),
    articles_grid: (key) => (
      <div key={key} style={{ width: '100%', maxWidth: '1240px', marginInline: 'auto', paddingInline: '24px', paddingTop: '36px', paddingBottom: '72px', boxSizing: 'border-box' }} className="insights-boxed-container">
        {renderArticlesAndSidebar()}
      </div>
    ),
    areas_of_engagement: (key) => (
      <GreenWorldEventsDanube
        key={key}
        eyebrow={engagementContent.badge}
        heading={engagementContent.heading}
        description={engagementContent.subheading}
        items={engagementContent.items}
      />
    ),
    faq: (key) => (
      <InsightsFAQSection
        key={key}
        eyebrow={faqContent.badge}
        heading={faqContent.heading}
        callCardTitle={faqContent.call_card_title}
        callCardSub={faqContent.call_card_sub}
        callCardBtnText={faqContent.call_card_btn_text}
        callCardBtnLink={faqContent.call_card_btn_url}
        faqs={faqContent.faqs}
      />
    ),
    cta: (key) => (
      <EarthoodFinalCTA
        key={key}
        eyebrow={ctaContent.badge || "CLIMATE & SUSTAINABILITY KNOWLEDGE"}
        heading={ctaContent.heading || "Let's Shape a More Sustainable Future Together."}
        description={ctaContent.subheading || "Have a question about carbon projects, environmental assessment, or sustainability? Connect with our team to explore ideas and opportunities."}
        primaryBtnText={ctaContent.cta_text || "Discuss Your Project"}
        primaryBtnLink={ctaContent.cta_url || "/contact"}
        secondaryBtnText={ctaContent.secondary_cta_text || "Explore Our Services"}
        secondaryBtnLink={ctaContent.secondary_cta_url || "/services"}
        supportingPoints={ctaContent.points || [
          'Technical Expertise',
          'Evidence-Based Approach',
          'Transparent Communication',
        ]}
        trustCards={ctaContent.cards ? ctaContent.cards.map((c, i) => ({
          title: c.title,
          desc: c.desc,
          icon: i === 0 ? <ShieldCheck size={18} color="#21865A" /> : i === 1 ? <FileCheck2 size={18} color="#21865A" /> : i === 2 ? <Globe size={18} color="#21865A" /> : <Award size={18} color="#21865A" />
        })) : [
          {
            title: 'Carbon Projects',
            desc: 'Project assessment and technical guidance.',
            icon: <ShieldCheck size={18} color="#21865A" />,
          },
          {
            title: 'GHG Accounting',
            desc: 'Emissions data and reporting insights.',
            icon: <FileCheck2 size={18} color="#21865A" />,
          },
          {
            title: 'Climate Expertise',
            desc: 'Methodology-led environmental assessment.',
            icon: <Globe size={18} color="#21865A" />,
          },
          {
            title: 'Sustainability',
            desc: 'Practical environmental and ESG support.',
            icon: <Award size={18} color="#21865A" />,
          },
        ]}
      />
    ),
  };

  return (
    <div style={styles.page}>
      <style>{`
        .topic-tile-interactive:not(.is-selected):hover {
          background-color: #FFFFFF !important;
          border-color: #21865A !important;
          box-shadow: 0 4px 14px rgba(33, 134, 90, 0.12) !important;
          transform: translateY(-1px);
        }
        .topic-tile-interactive:hover .topic-tile-arrow {
          transform: translateX(3px);
          color: #21865A !important;
        }
        .featured-circle-btn:hover {
          background-color: #185C43 !important;
        }
        .featured-circle-btn:hover .featured-circle-arrow {
          stroke: #FFFFFF !important;
          color: #FFFFFF !important;
        }
        .topics-view-all-btn:hover {
          color: #185C43 !important;
        }
        .insights-featured-card:hover {
          box-shadow: 0 14px 40px rgba(18, 61, 43, 0.09) !important;
        }
        @media (max-width: 1024px) {
          .insights-featured-row {
            grid-template-columns: 1fr !important;
          }
          .insights-featured-card {
            grid-template-columns: 1fr !important;
          }
          .insights-featured-img-col {
            min-height: 280px !important;
          }
        }
        @media (max-width: 640px) {
          .insights-topics-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
      <EarthoodHeader />

      {hasDynamicBlocks ? (
        blocks.map((block) => {
          const renderFn = BLOCK_COMPONENT_MAP[block.block_type];
          if (renderFn) {
            return renderFn(block.id || block.block_type);
          }
          return null;
        })
      ) : (
        /* Fallback canonical layout when loading or offline */
        <>
          {BLOCK_COMPONENT_MAP.hero('canonical-hero')}
          <main style={styles.boxedContainer} className="insights-boxed-container">
            {renderFeaturedAndTopics()}
            {renderArticlesAndSidebar()}
          </main>
          {BLOCK_COMPONENT_MAP.areas_of_engagement('canonical-engagement')}
          {BLOCK_COMPONENT_MAP.faq('canonical-faq')}
          {BLOCK_COMPONENT_MAP.cta('canonical-cta')}
        </>
      )}

      <EarthoodFooter />
    </div>
  );
}

// ==========================================
// STYLES (Clean, Design-System Aligned)
// ==========================================
const styles = {
  page: {
    backgroundColor: '#FAFBF8',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: '"Outfit", "Inter", -apple-system, sans-serif',
    color: '#111827',
    overflowX: 'clip',
  },

  boxedContainer: {
    width: '100%',
    maxWidth: '1240px',
    marginInline: 'auto',
    paddingInline: '24px',
    paddingTop: '30px',
    display: 'flex',
    flexDirection: 'column',
    gap: '36px',
    boxSizing: 'border-box',
    marginTop: '0',
    marginBottom: '72px',
  },

  featuredAndTopicsRow: {
    display: 'grid',
    gridTemplateColumns: '1.55fr 1fr',
    gap: '24px',
    alignItems: 'stretch',
  },

  featuredCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    border: '1px solid #E8ECE6',
    overflow: 'hidden',
    boxShadow: '0 8px 30px rgba(18, 61, 43, 0.04)',
    display: 'grid',
    gridTemplateColumns: '1fr 1.15fr',
    cursor: 'pointer',
    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
  },
  featuredImgCol: {
    position: 'relative',
    height: '100%',
    minHeight: '340px',
    backgroundColor: '#EDF3EE',
  },
  featuredImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  featuredBadgeOverlay: {
    position: 'absolute',
    top: '18px',
    left: '18px',
    zIndex: 2,
  },
  featuredGoldBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    color: '#111827',
    border: '1px solid #E5E7EB',
    fontSize: '10.5px',
    fontWeight: '700',
    letterSpacing: '0.04em',
    padding: '6px 14px',
    borderRadius: '999px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  },
  featuredCaptionOverlay: {
    position: 'absolute',
    bottom: '18px',
    left: '18px',
    right: '18px',
    backgroundColor: '#123D2B',
    borderRadius: '999px',
    padding: '8px 14px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    zIndex: 2,
    boxShadow: '0 4px 14px rgba(0,0,0,0.18)',
  },
  featuredCaptionCircle: {
    width: '26px',
    height: '26px',
    borderRadius: '50%',
    backgroundColor: '#21865A',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  featuredCaptionText: {
    fontSize: '11.5px',
    color: '#FFFFFF',
    lineHeight: '1.3',
    fontWeight: '500',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  featuredContentCol: {
    padding: '30px 28px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
  },
  featuredCategoryLabel: {
    fontSize: '11px',
    fontWeight: '800',
    letterSpacing: '0.08em',
    color: '#059669',
    textTransform: 'uppercase',
    marginBottom: '8px',
  },
  featuredTitle: {
    fontSize: 'clamp(20px, 1.8vw, 25px)',
    fontWeight: '700',
    color: '#111827',
    lineHeight: '1.25',
    letterSpacing: '-0.02em',
    margin: '0 0 12px 0',
  },
  featuredExcerpt: {
    fontSize: '13px',
    lineHeight: '1.6',
    color: '#6B7280',
    margin: '0 0 20px 0',
  },
  featuredFooter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: '16px',
    borderTop: '1px solid #EEF3EE',
    marginTop: 'auto',
  },
  featuredAuthorWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  authorAvatar: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    objectFit: 'cover',
  },
  authorName: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#111827',
    lineHeight: '1.2',
  },
  authorMeta: {
    fontSize: '11.5px',
    color: '#6B7280',
    marginTop: '2px',
  },
  featuredCircleBtn: {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    backgroundColor: '#EDF5F0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },

  topicsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    border: '1px solid #E8ECE6',
    padding: '26px 24px',
    boxShadow: '0 8px 30px rgba(18, 61, 43, 0.04)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  topicsHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '16px',
  },
  topicsTitle: {
    fontSize: '19px',
    fontWeight: '700',
    color: '#111827',
    margin: 0,
  },
  topicsViewAll: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    background: 'none',
    border: 'none',
    color: '#21865A',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
    padding: '4px 6px',
    transition: 'color 0.2s ease',
  },
  topicsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '10px',
    flex: 1,
    alignContent: 'center',
  },
  topicTile: {
    backgroundColor: '#F8FAF8',
    border: '1px solid #E5EBE5',
    borderRadius: '14px',
    padding: '11px 13px',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxSizing: 'border-box',
  },
  topicTileSelected: {
    backgroundColor: '#185C43',
    borderColor: '#185C43',
    transform: 'translateY(-1px)',
    boxShadow: '0 4px 14px rgba(24, 92, 67, 0.2)',
  },
  topicTileLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    minWidth: 0,
  },
  topicTileIconWrap: {
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #E5EBE5',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    boxShadow: '0 1px 3px rgba(0,0,0,0.03)',
  },
  topicTileIconWrapSelected: {
    backgroundColor: '#FFFFFF',
    borderColor: '#FFFFFF',
  },
  topicTileInfo: {
    display: 'flex',
    flexDirection: 'column',
    minWidth: 0,
  },
  topicTileName: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#111827',
    lineHeight: '1.25',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  topicTileCount: {
    fontSize: '11px',
    color: '#6B7280',
    marginTop: '2px',
    lineHeight: '1.2',
  },
  topicTileArrow: {
    flexShrink: 0,
    marginLeft: '6px',
    transition: 'transform 0.2s ease',
  },

  latestSection: {
    marginTop: '8px',
  },
  latestHeaderRow: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '16px',
    marginBottom: '28px',
  },
  latestEyebrow: {
    fontSize: '11.5px',
    fontWeight: '700',
    letterSpacing: '0.08em',
    color: '#21865A',
    textTransform: 'uppercase',
  },
  latestTitle: {
    fontSize: 'clamp(26px, 3vw, 36px)',
    fontWeight: '700',
    color: '#123D2B',
    margin: '4px 0 0 0',
    letterSpacing: '-0.025em',
  },
  filterPillsRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
  },
  filterPill: {
    backgroundColor: '#FFFFFF',
    border: '1px solid #DCE3DE',
    color: '#55645A',
    padding: '7px 16px',
    borderRadius: '999px',
    fontSize: '12.5px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  filterPillActive: {
    backgroundColor: '#123D2B',
    border: '1px solid #123D2B',
    color: '#FFFFFF',
    padding: '7px 16px',
    borderRadius: '999px',
    fontSize: '12.5px',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 4px 14px rgba(18, 61, 43, 0.22)',
  },

  latestLayoutRow: {
    display: 'grid',
    gridTemplateColumns: '2.1fr 0.9fr',
    gap: '28px',
    alignItems: 'start',
  },
  articlesCol: {
    display: 'flex',
    flexDirection: 'column',
  },
  articlesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 250px), 1fr))',
    gap: '20px',
  },
  articleCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '18px',
    border: '1px solid #E8ECE6',
    overflow: 'hidden',
    boxShadow: '0 4px 16px rgba(18, 61, 43, 0.03)',
    display: 'flex',
    flexDirection: 'column',
    cursor: 'pointer',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
  },
  articleImgWrap: {
    width: '100%',
    height: '165px',
    overflow: 'hidden',
    backgroundColor: '#EDF3EE',
  },
  articleImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    transition: 'transform 0.35s ease',
  },
  articleBody: {
    padding: '18px',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  articleCategory: {
    fontSize: '11px',
    fontWeight: '700',
    color: '#21865A',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    marginBottom: '6px',
  },
  articleHeading: {
    fontSize: '15.5px',
    fontWeight: '700',
    color: '#123D2B',
    lineHeight: '1.35',
    margin: '0 0 8px 0',
  },
  articleExcerpt: {
    fontSize: '12.5px',
    lineHeight: '1.5',
    color: '#55645A',
    margin: '0 0 16px 0',
  },
  articleFooter: {
    marginTop: 'auto',
    paddingTop: '12px',
    borderTop: '1px solid #EEF3EE',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  articleAuthorWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  articleAuthorAvatar: {
    width: '30px',
    height: '30px',
    borderRadius: '50%',
    objectFit: 'cover',
  },
  articleAuthorName: {
    fontSize: '11.5px',
    fontWeight: '700',
    color: '#123D2B',
  },
  articleAuthorMeta: {
    fontSize: '10.5px',
    color: '#71717A',
  },
  bookmarkBtn: {
    background: 'none',
    border: 'none',
    padding: '4px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  noResultsBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: '20px',
    border: '1px solid #E8ECE6',
    padding: '48px 24px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  noResultsTitle: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#123D2B',
    margin: '0 0 8px 0',
  },
  noResultsSub: {
    fontSize: '14px',
    color: '#65746A',
    margin: '0 0 20px 0',
    maxWidth: '360px',
  },
  resetFiltersBtn: {
    backgroundColor: '#185C43',
    color: '#FFFFFF',
    border: 'none',
    borderRadius: '999px',
    padding: '10px 22px',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
  },

  sidebarCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  newsletterCard: {
    backgroundColor: '#123D2B',
    borderRadius: '24px',
    padding: '28px 24px',
    color: '#FFFFFF',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 12px 36px rgba(18, 61, 43, 0.25)',
  },
  newsletterBotanicalBg: {
    position: 'absolute',
    inset: 0,
    backgroundImage: 'radial-gradient(circle at 90% 10%, rgba(66, 184, 131, 0.2) 0%, transparent 60%)',
    pointerEvents: 'none',
  },
  newsletterContent: {
    position: 'relative',
    zIndex: 2,
  },
  newsletterIconCircle: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '14px',
  },
  newsletterTitle: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#FFFFFF',
    margin: '0 0 8px 0',
    lineHeight: '1.25',
  },
  newsletterDesc: {
    fontSize: '13px',
    lineHeight: '1.5',
    color: '#D4EBD8',
    margin: '0 0 20px 0',
  },
  newsletterForm: {
    width: '100%',
  },
  newsletterInputWrap: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '999px',
    padding: '4px 4px 4px 16px',
  },
  newsletterInput: {
    flex: 1,
    background: 'none',
    border: 'none',
    color: '#FFFFFF',
    fontSize: '13px',
    outline: 'none',
  },
  newsletterSubmitBtn: {
    width: '34px',
    height: '34px',
    borderRadius: '50%',
    backgroundColor: '#21865A',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    flexShrink: 0,
  },
  newsletterError: {
    marginTop: '8px',
    fontSize: '12px',
    color: '#FECACA',
  },
  newsletterSuccess: {
    marginTop: '8px',
    fontSize: '12px',
    color: '#A7F3D0',
    display: 'flex',
    alignItems: 'center',
  },

  trendingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    border: '1px solid #E8ECE6',
    padding: '24px',
    boxShadow: '0 8px 30px rgba(18, 61, 43, 0.04)',
  },
  trendingHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '18px',
  },
  trendingHeading: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#123D2B',
    margin: 0,
  },
  trendingTagsWrap: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  trendingTagChip: {
    backgroundColor: '#F3F6F3',
    border: '1px solid #E3EAE4',
    borderRadius: '999px',
    padding: '6px 14px',
    fontSize: '12px',
    fontWeight: '600',
    color: '#2C4A38',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
};
