import React, { useState } from "react";
import { MEDIA_URL } from "../api/api";
import { useNavigate } from "react-router-dom";
import { ProductGridSkeleton } from "../components/LoadingStates";

function getImageUrl(imagePath) {
  if (!imagePath) return "/placeholder.png";
  return imagePath.startsWith("http") ? imagePath : `${MEDIA_URL}${imagePath}`;
}

function Home({
  products = [],
  loading,
  brands = ["All"],
  filterBrand = "All",
  setFilterBrand,
  searchQuery = "",
  setSearchQuery,
  currentPage,
  setCurrentPage,
  totalPages,
}) {
  const navigate = useNavigate();
  const [showHolidayBanner, setShowHolidayBanner] = useState(true);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const currentShoes = normalizedQuery
    ? products.filter((shoe) => {
        const name = (shoe.name || "").toLowerCase();
        const brand = (shoe.brand || "").toLowerCase();
        const category = (shoe.category || "").toLowerCase();
        return (
          name.includes(normalizedQuery) ||
          brand.includes(normalizedQuery) ||
          category.includes(normalizedQuery)
        );
      })
    : products;

  const spotlightShoe =
    products.find((p) => p.available && p.images?.[0]?.image) || products[0];

  const scrollToCollection = () => {
    document.getElementById("collection")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const sectionHeading = normalizedQuery
    ? `Results for "${searchQuery.trim()}"`
    : filterBrand !== "All"
    ? `${filterBrand} Collection`
    : "New Arrivals";

  return (
    <div className="animate-fade-in">
      {/* Minimalist Merry Christmas Banner */}
      {showHolidayBanner && (
        <div className="merry-christmas-banner" role="region" aria-label="Holiday greeting">
          <div className="container merry-banner-inner">
            <div className="merry-banner-content">
              <svg
                className="merry-tree-icon"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 2L13.2 4.5L12 4L10.8 4.5L12 2Z"
                  fill="#D4AF37"
                />
                <path
                  d="M12 5L6.5 13H10L5.5 19H18.5L14 13H17.5L12 5Z"
                  stroke="#D4AF37"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  fill="rgba(22, 101, 52, 0.35)"
                />
                <path d="M12 19V22" stroke="#D4AF37" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <span className="merry-banner-pill">Merry Christmas</span>
              <span className="merry-banner-text">
                Season&apos;s greetings from ShoeKave &mdash; unwrap your next favorite pair.
              </span>
            </div>
            <button
              type="button"
              className="merry-banner-close"
              onClick={() => setShowHolidayBanner(false)}
              aria-label="Dismiss holiday banner"
            >
              &times;
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="hero hero-holiday">
        {/* Minimalist Geometric Christmas Trees */}
        <svg
          className="hero-trees-decor"
          viewBox="0 0 320 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Left Tree */}
          <path
            d="M72 95L34 175H58L26 235H118L86 175H110L72 95Z"
            fill="rgba(22, 101, 52, 0.14)"
            stroke="rgba(212, 175, 55, 0.25)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <line x1="72" y1="235" x2="72" y2="255" stroke="rgba(212, 175, 55, 0.3)" strokeWidth="2" />

          {/* Center Tall Tree */}
          <path
            d="M168 24L172 34L182 35L174 41L176 51L168 45L160 51L162 41L154 35L164 34L168 24Z"
            fill="rgba(212, 175, 55, 0.6)"
          />
          <path
            d="M168 56L118 148H146L104 228H232L190 148H218L168 56Z"
            fill="rgba(22, 101, 52, 0.2)"
            stroke="rgba(212, 175, 55, 0.42)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="152" cy="134" r="2.2" fill="rgba(212, 175, 55, 0.7)" />
          <circle cx="184" cy="168" r="2.2" fill="rgba(185, 28, 28, 0.75)" />
          <circle cx="144" cy="196" r="2.2" fill="rgba(212, 175, 55, 0.7)" />
          <line x1="168" y1="228" x2="168" y2="255" stroke="rgba(212, 175, 55, 0.45)" strokeWidth="2.2" />

          {/* Right Tree */}
          <path
            d="M258 112L224 182H245L216 235H300L271 182H292L258 112Z"
            fill="rgba(22, 101, 52, 0.14)"
            stroke="rgba(212, 175, 55, 0.25)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <line x1="258" y1="235" x2="258" y2="255" stroke="rgba(212, 175, 55, 0.3)" strokeWidth="2" />
        </svg>

        <div className="hero-snow" aria-hidden="true">
          <span className="snowflake">&#10052;</span>
          <span className="snowflake">&#10053;</span>
          <span className="snowflake">&#10052;</span>
          <span className="snowflake">&#10053;</span>
          <span className="snowflake">&#10052;</span>
          <span className="snowflake">&#10053;</span>
          <span className="snowflake">&#10052;</span>
          <span className="snowflake">&#10053;</span>
        </div>
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-eyebrow">
              <span aria-hidden="true">&#10052;</span> Holiday Season &bull; Curated Footwear
            </span>
            <h1>Walk with Confidence</h1>
            <p>
              Step into the festive season with authentic sneakers and timeless
              silhouettes crafted for comfort and standout style.
            </p>
            <div className="hero-cta-group">
              <button
                type="button"
                className="btn btn-accent hero-primary-btn"
                onClick={scrollToCollection}
              >
                Shop Collection
              </button>
              {brands.length > 1 && (
                <button
                  type="button"
                  className="btn btn-outline hero-secondary-btn"
                  onClick={() => {
                    if (setFilterBrand) setFilterBrand("All");
                    scrollToCollection();
                  }}
                >
                  Explore Brands
                </button>
              )}
            </div>
          </div>

          {spotlightShoe && (
            <div
              className="hero-showcase"
              onClick={() => navigate(`/product/${spotlightShoe.id}`)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) =>
                e.key === "Enter" && navigate(`/product/${spotlightShoe.id}`)
              }
            >
              <div className="hero-showcase-media">
                <span className="hero-holiday-tag">Holiday Pick</span>
                <img
                  src={getImageUrl(spotlightShoe.images?.[0]?.image)}
                  alt={spotlightShoe.name}
                />
              </div>
              <div className="hero-showcase-caption">
                <div>
                  <span className="hero-showcase-brand">
                    {spotlightShoe.brand}
                  </span>
                  <p className="hero-showcase-name">{spotlightShoe.name}</p>
                </div>
                <span className="hero-showcase-price">
                  ₦ {Number(spotlightShoe.price).toLocaleString()}
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Collection Section */}
      <section id="collection" className="products-section">
        <div className="container">
          <div className="collection-header">
            <div className="collection-title-wrap">
              <h2 className="section-title">{sectionHeading}</h2>
              {!loading && (
                <span className="collection-count">
                  {currentShoes.length}{" "}
                  {currentShoes.length === 1 ? "pair" : "pairs"}
                </span>
              )}
            </div>

            {brands.length > 1 && setFilterBrand && (
              <div
                className="brand-filter-bar"
                role="tablist"
                aria-label="Filter by brand"
              >
                {brands.map((brand) => (
                  <button
                    type="button"
                    key={brand}
                    role="tab"
                    aria-selected={filterBrand === brand}
                    className={`brand-filter-pill ${
                      filterBrand === brand ? "active" : ""
                    }`}
                    onClick={() => setFilterBrand(brand)}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            )}
          </div>

          {loading ? (
            <ProductGridSkeleton count={8} />
          ) : currentShoes.length === 0 ? (
            <div className="empty-collection">
              <p>No sneakers matched your current filter.</p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  if (setFilterBrand) setFilterBrand("All");
                  if (setSearchQuery) setSearchQuery("");
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid">
              {currentShoes.map((shoe) => (
                <article
                  className="product-card"
                  key={shoe.id}
                  onClick={() => navigate(`/product/${shoe.id}`)}
                >
                  <div className="product-image-wrapper">
                    <img
                      src={getImageUrl(shoe.images?.[0]?.image)}
                      alt={shoe.name}
                      className="product-image"
                      loading="lazy"
                    />
                    <span
                      className={`product-stock-badge ${
                        shoe.available ? "available" : "unavailable"
                      }`}
                    >
                      {shoe.available ? "In Stock" : "Sold Out"}
                    </span>
                  </div>

                  <div className="product-info">
                    <div className="product-meta-row">
                      <span className="product-brand">{shoe.brand}</span>
                      {shoe.category && (
                        <span className="product-category">{shoe.category}</span>
                      )}
                    </div>

                    <h3 className="product-name">{shoe.name}</h3>

                    <p className="product-price">
                      ₦ {Number(shoe.price).toLocaleString()}
                    </p>

                    <button
                      type="button"
                      className="btn btn-outline product-add-btn"
                      disabled={!shoe.available}
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/product/${shoe.id}`);
                      }}
                    >
                      {shoe.available ? "Select Size" : "Unavailable"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {totalPages > 1 && !normalizedQuery && (
            <div className="pagination">
              <button
                type="button"
                className="btn btn-outline"
                disabled={currentPage === 1}
                onClick={() => {
                  setCurrentPage((prev) => Math.max(prev - 1, 1));
                  scrollToCollection();
                }}
              >
                Previous
              </button>

              <span className="page-info">
                Page {currentPage} of {totalPages}
              </span>

              <button
                type="button"
                className="btn btn-outline"
                disabled={currentPage === totalPages}
                onClick={() => {
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages));
                  scrollToCollection();
                }}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Home;
