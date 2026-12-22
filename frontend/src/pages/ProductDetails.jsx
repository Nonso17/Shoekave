import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import api, { MEDIA_URL } from "../api/api";
import { ProductDetailsSkeleton } from "../components/LoadingStates";

function getImageUrl(imagePath) {
  if (!imagePath) return "/placeholder.png";
  return imagePath.startsWith("http") ? imagePath : `${MEDIA_URL}${imagePath}`;
}

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setSelectedSize(null);
      setQuantity(1);
      setActiveImageIndex(0);

      try {
        const response = await api.get(`products/${id}/`);
        setProduct(response.data);
      } catch (error) {
        console.error(error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <ProductDetailsSkeleton />;
  }

  if (!product) {
    return (
      <div
        className="container"
        style={{
          padding: "4rem 1rem",
          textAlign: "center",
        }}
      >
        <h2>Product not found</h2>

        <p
          style={{
            color: "var(--text-secondary)",
            marginTop: "0.5rem",
          }}
        >
          The requested shoe listing could not be found.
        </p>

        <button
          type="button"
          className="btn btn-accent"
          style={{ marginTop: "1rem" }}
          onClick={() => navigate("/")}
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const images = product.images?.length ? product.images : [];
  const mainImageSrc = getImageUrl(images[activeImageIndex]?.image);
  const requiresSize =
    product.requires_size !== false &&
    !["beanies", "socks"].includes((product.brand || "").trim().toLowerCase());
  const selectedSizeObj = requiresSize
    ? product.sizes?.find((s) => s.size === selectedSize)
    : null;
  const generalStock = Number(product.stock || 0);
  const maxStock = requiresSize
    ? Number(selectedSizeObj?.stock || 0)
    : generalStock;

  const handleSelectSize = (sizeVal) => {
    setSelectedSize(sizeVal);
    setQuantity(1);
  };

  const handleDecreaseQty = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncreaseQty = () => {
    if (requiresSize && !selectedSize) {
      toast.warn("Please select a size first");
      return;
    }
    setQuantity((prev) => (maxStock > 0 ? Math.min(maxStock, prev + 1) : prev));
  };

  const handleAddToCart = () => {
    const qty = Math.max(1, Number(quantity || 1));

    if (requiresSize) {
      if (!selectedSize) {
        toast.warn("Please select a size");
        return;
      }
      if (selectedSizeObj && selectedSizeObj.stock <= 0) {
        toast.warn("Selected size is out of stock");
        return;
      }
      if (selectedSizeObj && qty > selectedSizeObj.stock) {
        toast.warn(`Only ${selectedSizeObj.stock} available for size ${selectedSize}`);
        return;
      }
      addToCart({
        ...product,
        selectedSize,
        quantity: qty,
      });
    } else {
      if (generalStock <= 0) {
        toast.warn("This product is currently out of stock");
        return;
      }
      if (qty > generalStock) {
        toast.warn(`Only ${generalStock} available in stock`);
        return;
      }
      addToCart({
        ...product,
        selectedSize: null,
        quantity: qty,
      });
    }

    navigate("/cart");
  };

  return (
    <div className="product-details animate-fade-in">
      <div className="container">
        <button
          type="button"
          className="details-back-btn"
          onClick={() => navigate(-1)}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Collection
        </button>

        <div className="details-grid">
          {/* Product Image Gallery */}
          <div className="details-gallery">
            <div className="details-image">
              <img src={mainImageSrc} alt={product.name} />
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    className="gallery-nav-btn prev"
                    aria-label="Previous image"
                    onClick={() =>
                      setActiveImageIndex((prev) =>
                        prev === 0 ? images.length - 1 : prev - 1
                      )
                    }
                  >
                    &#8249;
                  </button>
                  <button
                    type="button"
                    className="gallery-nav-btn next"
                    aria-label="Next image"
                    onClick={() =>
                      setActiveImageIndex((prev) =>
                        prev === images.length - 1 ? 0 : prev + 1
                      )
                    }
                  >
                    &#8250;
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="details-thumbnails" role="list">
                {images.map((img, idx) => (
                  <button
                    type="button"
                    key={img.id || idx}
                    className={`details-thumb-btn ${
                      idx === activeImageIndex ? "active" : ""
                    }`}
                    onClick={() => setActiveImageIndex(idx)}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <img
                      src={getImageUrl(img.image)}
                      alt={`${product.name} view ${idx + 1}`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Information & Actions */}
          <div className="details-info">
            <div className="details-eyebrow">
              <span className="product-brand">{product.brand}</span>
            </div>

            <h1 className="details-title">{product.name}</h1>

            <div className="details-price-row">
              <p className="details-price">
                ₦ {Number(product.price).toLocaleString()}
              </p>
              <span
                className={`details-stock-pill ${
                  product.available ? "available" : "unavailable"
                }`}
              >
                {product.available ? "In Stock" : "Out of Stock"}
              </span>
            </div>

            {requiresSize ? (
              <div className="details-size-section">
                <div className="details-size-header">
                  <h3>Select Size (EU)</h3>
                  {selectedSizeObj ? (
                    <span className="size-stock-hint">
                      {selectedSizeObj.stock <= 3
                        ? `Only ${selectedSizeObj.stock} left`
                        : `${selectedSizeObj.stock} in stock`}
                    </span>
                  ) : (
                    <span className="size-stock-hint muted">
                      Choose your size
                    </span>
                  )}
                </div>

                <div className="sizes">
                  {(product.sizes || []).map((item) => (
                    <button
                      type="button"
                      key={item.size}
                      disabled={item.stock === 0}
                      className={
                        selectedSize === item.size ? "size active" : "size"
                      }
                      onClick={() => handleSelectSize(item.size)}
                    >
                      {item.size}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="details-size-section">
                <div className="details-size-header">
                  <h3>Availability</h3>
                  <span
                    className={`size-stock-hint ${
                      generalStock > 0 ? "" : "muted"
                    }`}
                  >
                    {generalStock === 0
                      ? "Out of stock"
                      : generalStock <= 3
                      ? `Only ${generalStock} left`
                      : `${generalStock} in stock`}
                  </span>
                </div>
              </div>
            )}

            {product.available && (
              <div className="details-size-section">
                <div className="details-size-header">
                  <h3>Quantity</h3>
                  {maxStock > 0 && (!requiresSize || selectedSize) && (
                    <span className="size-stock-hint muted">
                      Max {maxStock}
                    </span>
                  )}
                </div>
                <div className="quantity-control" aria-label="Select quantity">
                  <button
                    type="button"
                    onClick={handleDecreaseQty}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    onClick={handleIncreaseQty}
                    disabled={
                      (requiresSize && !selectedSize) ||
                      (maxStock > 0 && quantity >= maxStock)
                    }
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            <button
              type="button"
              className="btn btn-accent details-add-btn"
              disabled={!product.available}
              onClick={handleAddToCart}
            >
              {!product.available
                ? "Out of Stock"
                : requiresSize && selectedSize
                ? `Add ${quantity} to Cart — Size ${selectedSize}`
                : `Add ${quantity} to Cart`}
            </button>

            {product.description && (
              <div className="details-description">
                <h4>Product Details</h4>
                <p>{product.description}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
