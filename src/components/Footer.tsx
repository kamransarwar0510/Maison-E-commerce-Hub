import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container-page py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-display text-2xl text-foreground mb-4">MAISON</h3>
            <p className="text-muted-foreground font-body text-sm leading-relaxed max-w-xs">
              Curated objects for mindful living. Each piece tells a story of craftsmanship and intention.
            </p>
          </div>

          <div>
            <h4 className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-4">Navigate</h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "Shop", path: "/shop" },
                { label: "About", path: "/about" },
                { label: "Contact", path: "/contact" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm font-body text-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-4">Connect</h4>
            <div className="flex flex-col gap-3 text-sm font-body text-foreground">
              <span>hello@maison.studio</span>
              <span>Instagram</span>
              <span>Pinterest</span>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border text-center">
          <p className="text-xs text-muted-foreground font-body tracking-wider">
            © 2026 MAISON. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
