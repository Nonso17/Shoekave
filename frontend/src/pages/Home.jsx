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
      {/* Festive Merry Christmas Banner */}
      {showHolidayBanner && (
        <div className="merry-christmas-banner" role="region" aria-label="Holiday greeting">
          <div className="container merry-banner-inner">
            <div className="merry-banner-content">
              <span className="merry-banner-emoji" aria-hidden="true">🎄</span>
              <span className="merry-banner-pill">Merry Christmas!</span>
              <span className="merry-banner-text">
                Season&apos;s greetings from ShoeKave &mdash; step into the holidays with fresh kicks &amp; festive style!
              </span>
              <span className="merry-banner-emoji" aria-hidden="true">🎁</span>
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
        {/* Rich Festive Christmas Trees + Ornaments + Gifts Scene */}
        <svg
          className="hero-trees-decor"
          viewBox="0 0 360 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Left Pine Tree */}
          <path
            d="M74 102L36 176H60L28 242H120L88 176H112L74 102Z"
            fill="#14532d"
            stroke="#22c55e"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <rect x="67" y="242" width="14" height="24" rx="2" fill="#78350f" />
          <circle cx="66" cy="158" r="4" fill="#ef4444" />
          <circle cx="84" cy="192" r="4" fill="#facc15" />
          <circle cx="56" cy="216" r="4" fill="#38bdf8" />

          {/* Center Grand Christmas Tree */}
          <path
            d="M180 12L186 28L203 29L190 39L194 55L180 46L166 55L170 39L157 29L174 28L180 12Z"
            fill="#facc15"
          />
          <path
            d="M180 54L124 142H154L108 232H252L206 142H236L180 54Z"
            fill="#166534"
            stroke="#D4AF37"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Gold Garland */}
          <path
            d="M148 122C168 134 192 134 212 122"
            stroke="#facc15"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M130 176C162 192 198 192 230 176"
            stroke="#facc15"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Glowing Ornaments */}
          <circle cx="164" cy="108" r="5" fill="#ef4444" />
          <circle cx="195" cy="144" r="5.5" fill="#facc15" />
          <circle cx="150" cy="166" r="5" fill="#38bdf8" />
          <circle cx="182" cy="198" r="5.5" fill="#ef4444" />
          <circle cx="218" cy="210" r="5" fill="#facc15" />
          <circle cx="136" cy="214" r="5" fill="#f472b6" />
          <rect x="170" y="232" width="20" height="32" rx="3" fill="#78350f" />

          {/* Wrapped Gift Boxes Under Tree */}
          <rect x="122" y="238" width="32" height="26" rx="3" fill="#dc2626" stroke="#facc15" strokeWidth="1.5" />
          <line x1="138" y1="238" x2="138" y2="264" stroke="#facc15" strokeWidth="3" />
          <line x1="122" y1="251" x2="154" y2="251" stroke="#facc15" strokeWidth="3" />

          <rect x="206" y="242" width="28" height="22" rx="3" fill="#2563eb" stroke="#facc15" strokeWidth="1.5" />
          <line x1="220" y1="242" x2="220" y2="264" stroke="#facc15" strokeWidth="2.5" />

          {/* Right Pine Tree */}
          <path
            d="M290 112L254 182H276L246 242H334L304 182H326L290 112Z"
            fill="#14532d"
            stroke="#22c55e"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <rect x="283" y="242" width="14" height="24" rx="2" fill="#78350f" />
          <circle cx="282" cy="166" r="4" fill="#facc15" />
          <circle cx="302" cy="204" r="4" fill="#ef4444" />
          <circle cx="272" cy="222" r="4" fill="#facc15" />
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
              <span aria-hidden="true">🎄</span> Merry Christmas &bull; Holiday Drop
            </span>
            <h1>Walk with Confidence</h1>
            <p>
              Celebrate the season in style. Discover authentic sneakers and
              timeless silhouettes crafted for holiday gifting and standout
              everyday wear.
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
                <span className="hero-holiday-tag">🎁 Holiday Pick</span>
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
