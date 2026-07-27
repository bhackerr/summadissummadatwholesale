import logo from '@assets/logo_no_bg.png';

export function Footer() {
  return (
    <footer className="bg-card border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12 mb-16">
          <div className="max-w-sm text-center md:text-left">
            <img src={logo} alt="Nay's Kitchen" className="h-16 w-auto object-contain mx-auto md:mx-0 mb-6 rounded-sm" />
            <p className="text-muted-foreground">
              Wholesale food made with love and built for business. Bringing the heart of home cooking to your shelves and menus.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-12 text-center md:text-left">
            <div>
              <h3 className="font-display font-bold text-lg mb-6 text-foreground">Navigation</h3>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li><a href="#about" className="hover:text-primary transition-colors">Our Story</a></li>
                <li><a href="#products" className="hover:text-primary transition-colors">Products</a></li>
                <li><a href="#how-it-works" className="hover:text-primary transition-colors">How It Works</a></li>
                <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-display font-bold text-lg mb-6 text-foreground">Contact</h3>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li>Wholesale Inquiries</li>
                <li>hello@summadissummadat.com</li>
                <li>1-774-437-0594</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Nay's Summa Dis Summa Dat Kitchen. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
