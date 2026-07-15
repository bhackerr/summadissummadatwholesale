import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { HeartHandshake, ChefHat, Truck, Award } from 'lucide-react';
import { useCreateApplication } from '@workspace/api-client-react';

import logo from '@assets/logo_no_bg.png';
import redBox from '@assets/413602CB-0860-4E55-B4C5-58946E3AFC3E_1784139359841.png';
import blackBox from '@assets/335426B4-0DB4-4155-9371-05F5B789EC54_1784139359841.png';
import packagingSpread from '@assets/AC5132BE-9BAB-4BE5-86C0-F3CDCF7FCBF5_1784139359841.png';

export default function Home() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    businessName: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const createApplication = useCreateApplication();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('idle');
    createApplication.mutate({
      data: {
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        businessName: formData.businessName,
        email: formData.email,
        phone: formData.phone,
        message: formData.message
      }
    }, {
      onSuccess: () => {
        setSubmitStatus('success');
        setFormData({ firstName: '', lastName: '', businessName: '', email: '', phone: '', message: '' });
      },
      onError: () => {
        setSubmitStatus('error');
      }
    });
  };

  return (
    <div className="w-full overflow-x-hidden font-sans">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90dvh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="/soul-food-spread.jpg" 
            alt="Soul Food Spread" 
            className="w-full h-full object-cover opacity-30 object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>

        <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
          <motion.img 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            src={logo} 
            alt="Nay's Summa Dis Summa Dat" 
            className="w-64 md:w-80 lg:w-96 rounded-xl shadow-2xl mb-8 border border-white/10"
          />
          
          <motion.h1 
            className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 max-w-4xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Wholesale food. <br className="hidden md:block"/>
            <span className="text-primary italic font-normal">Made with love.</span> Built for business.
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl text-foreground/80 max-w-2xl mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Bring the heart of traditional home cooking to your shelves and menus. Premium wholesale sauces, blends, and culinary essentials.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Button size="lg" className="h-14 px-8 text-lg font-bold bg-primary hover:bg-primary/90 rounded-md shadow-lg" onClick={() => {
              document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              View Products
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold border-white/20 hover:bg-white/5 rounded-md" onClick={() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              Become a Partner
            </Button>
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT / STORY */}
      <section id="about" className="py-24 bg-card relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
                From our family kitchen <br/> to <span className="text-primary italic">your business</span>.
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Nay's Summa Dis Summa Dat started with a simple belief: food should have soul. What began as beloved family recipes shared around a crowded dinner table has grown into a premium wholesale line.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We've scaled our production without losing the essence of what makes our food special. Whether you're stocking grocery shelves or running a commercial kitchen, our products bring authentic, unapologetic flavor to every dish.
              </p>
              <div className="flex items-center gap-4 text-foreground font-medium">
                <ChefHat className="text-primary w-6 h-6" />
                <span>Authentic Recipes</span>
                <span className="w-1.5 h-1.5 rounded-full bg-primary mx-2"></span>
                <span>Wholesale Scale</span>
              </div>
            </motion.div>
            
            <motion.div 
              className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <img 
                src="/spices-macro.jpg" 
                alt="Premium Spice Blends" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. PRODUCTS / CATALOG */}
      <section id="products" className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Wholesale Catalog</h2>
            <p className="text-lg text-muted-foreground">
              Premium packaging. Retail-ready. Packed with flavor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              className="group flex flex-col bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-colors"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="bg-white/5 p-8 flex justify-center items-center aspect-square relative">
                <img src={redBox} alt="Signature Red Box Blend" className="w-full max-w-[240px] object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 text-center flex-1 flex flex-col">
                <h3 className="font-display text-2xl font-bold mb-3">Signature Blend</h3>
                <p className="text-muted-foreground mb-6 flex-1">Our classic retail-ready red box. Perfect for shelf display and home cooks.</p>
                <span className="text-primary font-bold tracking-wide text-sm uppercase">Case of 24</span>
              </div>
            </motion.div>

            <motion.div 
              className="group flex flex-col bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-colors"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="bg-white/5 p-8 flex justify-center items-center aspect-square relative">
                <img src={blackBox} alt="Reserve Black Box Blend" className="w-full max-w-[240px] object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 text-center flex-1 flex flex-col">
                <h3 className="font-display text-2xl font-bold mb-3">Reserve Edition</h3>
                <p className="text-muted-foreground mb-6 flex-1">The premium black box series featuring bold, elevated flavor profiles.</p>
                <span className="text-primary font-bold tracking-wide text-sm uppercase">Case of 24</span>
              </div>
            </motion.div>

            <motion.div 
              className="group flex flex-col bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-colors"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="bg-white/5 p-8 flex justify-center items-center aspect-square relative">
                <img src={packagingSpread} alt="Complete Wholesale Assortment" className="w-full object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 text-center flex-1 flex flex-col">
                <h3 className="font-display text-2xl font-bold mb-3">Complete Assortment</h3>
                <p className="text-muted-foreground mb-6 flex-1">The full spread including boxes and bulk pouches for commercial use.</p>
                <span className="text-primary font-bold tracking-wide text-sm uppercase">Mixed Pallet</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-24 bg-card border-y border-border">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Soulful Quality", desc: "Authentic, home-style recipes scaled for business.", icon: HeartHandshake },
              { title: "Retail Ready", desc: "Premium, eye-catching packaging designed to sell.", icon: ChefHat },
              { title: "Fast Fulfillment", desc: "Reliable shipping times to keep you stocked.", icon: Truck },
              { title: "Great Margins", desc: "Competitive wholesale pricing for our partners.", icon: Award }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                className="text-center p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="w-16 h-16 mx-auto bg-background border border-border rounded-full flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section id="how-it-works" className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-center mb-16">Partnering is Simple</h2>
          
          <div className="space-y-12">
            {[
              { step: "01", title: "Apply for an Account", desc: "Fill out the wholesale inquiry form below with your business details." },
              { step: "02", title: "Review & Approval", desc: "Our team will review your application and provide access to wholesale pricing." },
              { step: "03", title: "Place Your Order", desc: "Order cases or pallets directly through your dedicated rep." },
              { step: "04", title: "We Ship Direct", desc: "Fast, reliable shipping right to your warehouse or retail location." }
            ].map((step, i) => (
              <motion.div 
                key={i}
                className="flex items-start gap-6 md:gap-10"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="flex-shrink-0 w-16 h-16 bg-primary text-primary-foreground font-display font-bold text-2xl flex items-center justify-center rounded-xl">
                  {step.step}
                </div>
                <div className="pt-2">
                  <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
                  <p className="text-lg text-muted-foreground">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONTACT / APPLY */}
      <section id="contact" className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Apply for Wholesale</h2>
            <p className="text-muted-foreground text-lg">
              Ready to bring Nay's Kitchen to your customers? Fill out the form below and our team will get back to you.
            </p>
          </div>

          <motion.form 
            className="space-y-6 bg-background p-8 md:p-10 rounded-2xl border border-border shadow-xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
          >
            {submitStatus === 'success' && (
              <div className="bg-primary/10 border border-primary p-4 rounded-md text-center">
                <p className="text-primary font-medium">Thank you! We'll be in touch soon.</p>
              </div>
            )}
            {submitStatus === 'error' && (
              <div className="bg-destructive/10 border border-destructive p-4 rounded-md text-center">
                <p className="text-destructive font-medium">Something went wrong. Please try again.</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">First Name</label>
                <Input 
                  placeholder="John" 
                  className="h-12 bg-card border-border"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Last Name</label>
                <Input 
                  placeholder="Doe" 
                  className="h-12 bg-card border-border"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Business Name</label>
              <Input 
                placeholder="Your Company LLC" 
                className="h-12 bg-card border-border"
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Email Address</label>
              <Input 
                type="email" 
                placeholder="john@company.com" 
                className="h-12 bg-card border-border"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Phone Number (Optional)</label>
              <Input 
                type="tel" 
                placeholder="(555) 123-4567" 
                className="h-12 bg-card border-border"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Tell us about your business</label>
              <Textarea 
                placeholder="We run a chain of grocery stores in the Southeast..." 
                className="min-h-[120px] bg-card border-border resize-none"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
              />
            </div>

            <Button 
              type="submit" 
              className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 mt-4 rounded-md"
              disabled={createApplication.isPending}
            >
              {createApplication.isPending ? 'Submitting...' : 'Submit Inquiry'}
            </Button>
          </motion.form>
        </div>
      </section>

    </div>
  );
}
