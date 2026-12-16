import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";
import Pagination from "../components/Pagination";
import type { Category, ProductPage, ProductSort } from "../types/api";
import { getCategories, getProducts } from "../services/productService";
import { getErrorMessage } from "../services/api";

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const keyword = searchParams.get("keyword") || "";
  const categoryId = searchParams.get("categoryId") || "";
  const sort = (searchParams.get("sort") as ProductSort) || "newest";
  const page = Math.max(1, Number(searchParams.get("page") || 1));

  const [data, setData] = useState<ProductPage | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      getProducts({
        keyword: keyword || undefined,
        categoryId: categoryId ? Number(categoryId) : undefined,
        sort,
        page,
        limit: 8,
      })
        .then((res) => {
          setData(res);
          setError("");
        })
        .catch((err) => setError(getErrorMessage(err)))
        .finally(() => setLoading(false));
    }, 400);

    return () => clearTimeout(timer);
  }, [keyword, categoryId, sort, page]);

  const updateParams = (updates: Record<string, string | undefined>) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k, v]) => {
      if (v) next.set(k, v);
      else next.delete(k);
    });
    setSearchParams(next);
  };

  return (
    <>
      <SearchBar
        keyword={keyword}
        categoryId={categoryId}
        sort={sort}
        categories={categories}
        onKeywordChange={(v) =>
          updateParams({ keyword: v || undefined, page: undefined })
        }
        onCategoryChange={(v) =>
          updateParams({ categoryId: v || undefined, page: undefined })
        }
        onSortChange={(v) =>
          updateParams({
            sort: v === "newest" ? undefined : v,
            page: undefined,
          })
        }
      />

      {error && <p className="container status error">{error}</p>}
      {loading && !data && (
        <p className="container status">Đang tải sản phẩm...</p>
      )}

      {data && (
        <div className={loading ? "loading-fade" : ""}>
          <ProductList title="Sản phẩm" items={data.items} />
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            onChange={(p) =>
              updateParams({ page: p > 1 ? String(p) : undefined })
            }
          />
        </div>
      )}
    </>
  );
}
