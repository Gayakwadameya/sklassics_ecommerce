
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { fetchCatalog } from "../lib/guestCart";
import type { CatalogCategory, CatalogItem } from "../services/coreCommerceApi";
import { productDetailHref } from "../lib/productLinks";

const WISHLIST_KEY = "rudraamshika-wishlist";

type WishlistProduct = {
  item: CatalogItem;
  category: CatalogCategory;
};

function readWishlist(): string[] {
  try {
    const saved = JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
    return Array.isArray(saved) ? saved.map(String) : [];
  } catch {
    return [];
  }
}

export function WishlistPage() {
  const [savedIds, setSavedIds] = useState<string[]>(readWishlist);
  const [products, setProducts] = useState<WishlistProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const refresh = () => setSavedIds(readWishlist());

    window.addEventListener("wishlist-updated", refresh);
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener("wishlist-updated", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  useEffect(() => {
    let active = true;

    fetchCatalog()
      .then((categories: CatalogCategory[]) => {
        if (!active) return;

        const rows: WishlistProduct[] = categories.flatMap((category) =>
          (category.items || []).map((item) => ({ item, category }))
        );

        setProducts(rows);
      })
      .catch(() => {
        if (active) setError("Unable to load your wishlist products.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const wishlistProducts = useMemo(
    () =>
      savedIds
        .map((id) => products.find(
          ({ item }) => String(item.id) === id
        ))
        .filter((row): row is WishlistProduct => Boolean(row)),
    [savedIds, products]
  );

  const removeFromWishlist = (id: string) => {
    const updated = savedIds.filter((savedId) => savedId !== id);

    localStorage.setItem(WISHLIST_KEY, JSON.stringify(updated));
    setSavedIds(updated);
    window.dispatchEvent(new Event("wishlist-updated"));
  };

  return (
    <main className="wishlist-page">
      <div className="wishlist-container">
        <div className="wishlist-heading">
          <h1>My Wishlist</h1>
          <p>{savedIds.length} saved products</p>
        </div>

        {loading ? (
          <p>Loading your wishlist...</p>
        ) : error ? (
          <p role="alert">{error}</p>
        ) : wishlistProducts.length === 0 ? (
          <div className="wishlist-empty">
            <h2>Your wishlist is empty</h2>
            <p>Save the products you love and find them here.</p>
            <Link to="/categories">Continue Shopping</Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlistProducts.map(({ item, category }) => (
              <article className="wishlist-card" key={item.id}>
                <Link to={productDetailHref(item.id)} className="wishlist-image">
                  {item.image_url ? (
                    <img src={item.image_url} alt={item.name} />
                  ) : (
                    <span>No image available</span>
                  )}
                </Link>

                <div className="wishlist-details">
                  <small>{category.name}</small>

                  <Link
                    to={productDetailHref(item.id)}
                    className="wishlist-product-name"
                  >
                    {item.name}
                  </Link>

                  <strong>
                    ₹{Number(item.price || 0).toLocaleString("en-IN")}
                  </strong>

                  <div className="wishlist-actions">
                    <Link to={productDetailHref(item.id)}>
                      View Product
                    </Link>

                    <button
                      type="button"
                      onClick={() => removeFromWishlist(String(item.id))}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <style>{`
 .wishlist-page {
  min-height: 65vh;
  padding: 40px var(--page-gutter, 44px);
  background: #fbf8f3;
}

       .wishlist-container {
  max-width: none;
  margin: 0;
}

        .wishlist-heading {
          margin-bottom: 30px;
          border-bottom: 1px solid #e6e0d8;
          padding-bottom: 18px;
        }

        .wishlist-heading h1 {
          margin: 0 0 8px;
          color: #641e2b;
          font-size: 30px;
        }

        .wishlist-heading p {
          margin: 0;
          color: #777;
        }

        .wishlist-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }

        .wishlist-card {
          overflow: hidden;
          background: #fff;
          border: 1px solid #e8e3dc;
          border-radius: 9px;
        }

        .wishlist-image {
          display: flex;
          height: 270px;
          align-items: center;
          justify-content: center;
          background: #f5f3ef;
        }

        .wishlist-image img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .wishlist-details {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 15px;
        }

        .wishlist-details small {
          color: #888;
        }

        .wishlist-product-name {
          color: #252525;
          text-decoration: none;
          font-weight: 600;
        }

        .wishlist-details strong {
          color: #641e2b;
          font-size: 18px;
        }

        .wishlist-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-top: 8px;
        }

        .wishlist-actions a,
.wishlist-actions button {
  border: 1px solid #D5A62E;
  border-radius: 6px;
  padding: 10px 12px;
  background: #D5A62E;
  color: #30251D;
  text-decoration: none;
  cursor: pointer;
  font-size: 13px;
  font-weight: 700;
  transition: all 0.2s ease;
}

        .wishlist-actions button {
  background: #806044;
  border-color: #806044;
  color: #ffffff;
}

        .wishlist-empty {
          padding: 65px 20px;
          text-align: center;
          background: #fff;
          border-radius: 10px;
        }

        .wishlist-empty a {
          display: inline-block;
          margin-top: 15px;
          padding: 12px 22px;
          background: #66545e;
          color: white;
          text-decoration: none;
          border-radius: 5px;
        }

        @media (max-width: 900px) {
          .wishlist-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 480px) {
          .wishlist-grid {
            gap: 10px;
          }

          .wishlist-image {
            height: 190px;
          }

          .wishlist-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .wishlist-actions a,
          .wishlist-actions button {
            text-align: center;
          }
        }
          .wishlist-actions button:hover {
  background: #684B35;
  border-color: #684B35;
}
         <div className="wishlist-actions">
  <Link
    to={productDetailHref(item.id)}
    className="wishlist-view-button"
  >
    View Product
  </Link>

  <button
    type="button"
    className="wishlist-remove-button"
    onClick={() => removeFromWishlist(String(item.id))}
  >
    Remove
  </button>
</div>
      `}</style>
    </main>
  );
}
