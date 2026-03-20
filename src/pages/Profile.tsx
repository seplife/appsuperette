import { User, Package, Heart, Bell, LogIn } from "lucide-react";
import AppHeader from "@/components/layout/AppHeader";
import AppFooter from "@/components/layout/AppFooter";

const Profile = () => {
  return (
    <div className="min-h-screen">
      <AppHeader />

      <div className="container px-4 py-6">
        <h1 className="text-2xl font-display font-bold text-foreground mb-6">Mon Profil</h1>

        <div className="bg-card rounded-xl p-6 shadow-card text-center mb-6">
          <div className="w-20 h-20 rounded-full gradient-hero mx-auto flex items-center justify-center mb-3">
            <User className="w-8 h-8 text-primary-foreground" />
          </div>
          <p className="text-muted-foreground text-sm mb-4">
            Connectez-vous pour accéder à votre compte
          </p>
          <button className="gradient-hero text-primary-foreground font-semibold text-sm px-8 py-2.5 rounded-full hover:opacity-90 transition-opacity inline-flex items-center gap-2">
            <LogIn className="w-4 h-4" />
            Se connecter
          </button>
        </div>

        <div className="space-y-2">
          {[
            { icon: Package, label: "Mes commandes" },
            { icon: Heart, label: "Mes favoris" },
            { icon: Bell, label: "Notifications" },
          ].map(({ icon: Icon, label }) => (
            <button
              key={label}
              className="w-full bg-card rounded-lg p-4 shadow-card flex items-center gap-3 text-left hover:shadow-elevated transition-shadow"
            >
              <Icon className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-foreground">{label}</span>
            </button>
          ))}
        </div>
      </div>

      <AppFooter />
    </div>
  );
};

export default Profile;
