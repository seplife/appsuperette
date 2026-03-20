import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import AppHeader from "@/components/layout/AppHeader";
import AppFooter from "@/components/layout/AppFooter";

const Catalogue = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlSearch = searchParams.get("search") || "";
  const [search, setSearch] = useState(urlSearch);
  const activeCategory = searchParams.get("category") || "all";

  // Sync local search with URL param
  useEffect(() => {
    setSearch(urlSearch);
  }, [urlSearch]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory === "all" || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const setCategory = (id: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (id === "all") {
      newParams.delete("category");
    } else {
      newParams.set("category", id);
    }
    setSearchParams(newParams);
  };

  return (
    <div className="min-h-screen">
      <AppHeader />

      <div className="container px-4 py-4">
        {/* Active category title */}
        {activeCategory !== "all" && (
          <h2 className="text-lg font-bold mb-3 capitalize">
            {categories.find(c => c.id === activeCategory)?.name || activeCategory}
          </h2>
        )}

        {/* Results */}
        <p className="text-xs text-muted-foreground mb-3">
          {filtered.length} produit{filtered.length !== 1 ? "s" : ""} trouvé{filtered.length !== 1 ? "s" : ""}
        </p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-sm">Aucun produit trouvé</p>
          </div>
        )}
      </div>

      <AppFooter />
    </div>
  );
};

export default Catalogue;
