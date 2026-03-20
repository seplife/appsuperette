import { Plus, Star } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock) return;
    addToCart(product);
    toast.success(`${product.name} ajouté au panier`);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Link
        to={`/produit/${product.id}`}
        className="block bg-card rounded-lg overflow-hidden shadow-card hover:shadow-elevated transition-shadow group"
      >
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {product.isPromo && discount > 0 && (
            <span className="absolute top-2 left-2 gradient-hero text-primary-foreground text-xs font-bold px-2 py-0.5 rounded-full">
              -{discount}%
            </span>
          )}
          {!product.inStock && (
            <div className="absolute inset-0 bg-foreground/40 flex items-center justify-center">
              <span className="bg-card text-foreground text-xs font-bold px-3 py-1 rounded-full">
                Rupture
              </span>
            </div>
          )}
        </div>
        <div className="p-3">
          <p className="text-xs text-muted-foreground capitalize mb-1">{product.category}</p>
          <h3 className="text-sm font-semibold text-foreground line-clamp-2 leading-tight mb-2">
            {product.name}
          </h3>
          <div className="flex items-center gap-1 mb-2">
            <Star className="w-3 h-3 fill-accent text-accent" />
            <span className="text-xs text-muted-foreground">{product.rating}</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-base font-bold text-primary">
                {product.price.toLocaleString()} F
              </span>
              {product.originalPrice && (
                <span className="text-xs text-muted-foreground line-through ml-1">
                  {product.originalPrice.toLocaleString()} F
                </span>
              )}
            </div>
            <button
              onClick={handleAdd}
              disabled={!product.inStock}
              className="w-8 h-8 rounded-full gradient-hero text-primary-foreground flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-40"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
