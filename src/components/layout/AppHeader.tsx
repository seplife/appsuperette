import { ShoppingCart, Search, Menu, MapPin, User, ChevronDown } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useState, useRef } from "react";
import { categories } from "@/data/products";
import { motion } from "framer-motion";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const AppHeader = () => {
  const { totalItems } = useCart();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (selectedCategory !== "all") params.set("category", selectedCategory);
    navigate(`/catalogue${params.toString() ? `?${params}` : ""}`);
  };

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-[hsl(30,10%,13%)] text-white">
        <div className="container flex items-center gap-3 h-[56px] px-3">
          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger asChild>
              <button className="lg:hidden p-1.5 hover:outline hover:outline-1 hover:outline-white/40 rounded-sm">
                <Menu className="w-5 h-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-card w-[280px] p-0">
              <SheetHeader className="gradient-hero p-4">
                <SheetTitle className="text-primary-foreground text-left flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Bonjour, Client
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col py-2">
                <p className="px-4 py-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                  Catégories
                </p>
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/catalogue?category=${cat.id}`}
                    className="px-4 py-2.5 text-sm text-foreground hover:bg-muted transition-colors"
                  >
                    {cat.icon} {cat.name}
                  </Link>
                ))}
                <div className="border-t border-border my-2" />
                <Link to="/profil" className="px-4 py-2.5 text-sm text-foreground hover:bg-muted transition-colors">
                  Mon compte
                </Link>
                <Link to="/panier" className="px-4 py-2.5 text-sm text-foreground hover:bg-muted transition-colors">
                  Mon panier
                </Link>
              </nav>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link
            to="/"
            className="shrink-0 flex items-center gap-1.5 p-1 hover:outline hover:outline-1 hover:outline-white/40 rounded-sm"
          >
            <div className="w-7 h-7 rounded gradient-hero flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xs font-display">Y</span>
            </div>
            <span className="font-display font-bold text-base hidden sm:block leading-tight">
              YAO&FILS
            </span>
          </Link>

          {/* Delivery location — desktop */}
          <Link
            to="/"
            className="hidden lg:flex items-center gap-1 text-xs p-1 hover:outline hover:outline-1 hover:outline-white/40 rounded-sm shrink-0"
          >
            <MapPin className="w-4 h-4 text-white/70" />
            <div className="leading-tight">
              <span className="text-white/70 text-[11px] block">Livraison à</span>
              <span className="font-bold text-white text-xs">Divo</span>
            </div>
          </Link>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex flex-1 max-w-[600px] h-[38px] rounded-md overflow-hidden mx-auto">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="hidden sm:block bg-[hsl(36,20%,90%)] text-[hsl(30,10%,15%)] text-xs px-2 border-r border-border font-medium cursor-pointer hover:bg-[hsl(36,20%,85%)] focus:outline-none"
            >
              <option value="all">Tous</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher dans YAO&FILS"
              className="flex-1 px-3 text-sm text-[hsl(30,10%,15%)] bg-white placeholder:text-[hsl(30,8%,55%)] focus:outline-none min-w-0"
            />
            <button
              type="submit"
              className="bg-[hsl(28,85%,52%)] hover:bg-[hsl(28,85%,45%)] px-3 flex items-center justify-center transition-colors"
            >
              <Search className="w-5 h-5 text-[hsl(30,10%,15%)]" />
            </button>
          </form>

          {/* Account — desktop */}
          <Link
            to="/profil"
            className="hidden md:flex flex-col text-xs p-1 hover:outline hover:outline-1 hover:outline-white/40 rounded-sm shrink-0 leading-tight"
          >
            <span className="text-white/70 text-[11px]">Bonjour, Client</span>
            <span className="font-bold text-white flex items-center gap-0.5">
              Compte <ChevronDown className="w-3 h-3" />
            </span>
          </Link>

          {/* Orders — desktop */}
          <Link
            to="/profil"
            className="hidden lg:flex flex-col text-xs p-1 hover:outline hover:outline-1 hover:outline-white/40 rounded-sm shrink-0 leading-tight"
          >
            <span className="text-white/70 text-[11px]">Retours</span>
            <span className="font-bold text-white">& Commandes</span>
          </Link>

          {/* Cart */}
          <Link
            to="/panier"
            className="flex items-center gap-0.5 p-1 hover:outline hover:outline-1 hover:outline-white/40 rounded-sm shrink-0 relative"
          >
            <div className="relative">
              <ShoppingCart className="w-6 h-6" />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[hsl(28,85%,52%)] text-[hsl(30,10%,15%)] text-xs font-bold flex items-center justify-center"
                >
                  {totalItems}
                </motion.span>
              )}
            </div>
            <span className="hidden sm:block text-xs font-bold ml-1">Panier</span>
          </Link>
        </div>
      </div>

      {/* Secondary nav — categories */}
      <div className="bg-[hsl(30,10%,18%)] text-white text-sm border-t border-white/10">
        <div className="container flex items-center gap-1 h-[40px] px-3 overflow-x-auto scrollbar-hide">
          <Link
            to="/catalogue"
            className="shrink-0 flex items-center gap-1 px-2 py-1 text-xs font-bold hover:outline hover:outline-1 hover:outline-white/40 rounded-sm"
          >
            <Menu className="w-4 h-4" /> Tous
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/catalogue?category=${cat.id}`}
              className="shrink-0 px-2 py-1 text-xs hover:outline hover:outline-1 hover:outline-white/40 rounded-sm whitespace-nowrap"
            >
              {cat.name}
            </Link>
          ))}
          <Link
            to="/catalogue?category=promos"
            className="shrink-0 px-2 py-1 text-xs font-bold text-[hsl(28,85%,52%)] hover:outline hover:outline-1 hover:outline-white/40 rounded-sm"
          >
            🔥 Offres du jour
          </Link>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
