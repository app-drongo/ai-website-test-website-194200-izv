'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'TechFlow',
  tagline: 'Innovative solutions that transform your digital experience and drive success',
  description:
    'Building the future of technology with cutting-edge solutions that empower businesses to thrive in the digital age.',

  // Company Links
  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
  ],

  // Legal Links
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],

  // Social Links
  socialLinks: [
    { platform: 'github', href: 'https://github.com', label: 'GitHub' },
    { platform: 'twitter', href: 'https://twitter.com', label: 'Twitter' },
    { platform: 'linkedin', href: 'https://linkedin.com', label: 'LinkedIn' },
  ],

  // Contact Info
  contactInfo: [
    { type: 'email', value: 'hello@techflow.com', href: 'mailto:hello@techflow.com' },
    { type: 'phone', value: '+1 (555) 123-4567', href: 'tel:+15551234567' },
  ],

  // Newsletter
  newsletterTitle: 'Stay Updated',
  newsletterDescription: 'Get the latest updates and insights delivered to your inbox.',
  newsletterPlaceholder: 'Enter your email',
  newsletterButtonText: 'Subscribe',

  // Copyright
  copyrightText: '© 2024 TechFlow. All rights reserved.',

  // Address
  address: '123 Innovation Drive, Tech Valley, CA 94000',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case 'github':
        return <Github className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      default:
        return null;
    }
  };

  const getContactIcon = (type: string) => {
    switch (type) {
      case 'email':
        return <Mail className="h-4 w-4" />;
      case 'phone':
        return <Phone className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const handleLinkClick = (href: string) => {
    if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) {
      window.open(href, '_blank', 'noopener noreferrer');
    } else {
      navigate(href);
    }
  };

  return (
    <footer id="footer" className="bg-muted text-muted-foreground">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid gap-12 lg:grid-cols-4 md:grid-cols-2">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-foreground mb-2">
                <span data-editable="companyName">{config.companyName}</span>
              </h3>
              <p className="text-sm mb-4">
                <span data-editable="tagline">{config.tagline}</span>
              </p>
              <p className="text-sm leading-relaxed">
                <span data-editable="description">{config.description}</span>
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4" />
                <span data-editable="address">{config.address}</span>
              </div>
              {config.contactInfo.map((contact, idx) => (
                <button
                  key={idx}
                  onClick={() => handleLinkClick(contact.href)}
                  className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
                  data-editable-href={`contactInfo[${idx}].href`}
                  data-href={contact.href}
                >
                  {getContactIcon(contact.type)}
                  <span data-editable={`contactInfo[${idx}].value`}>{contact.value}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <nav className="space-y-3">
              {config.companyLinks.map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => handleLinkClick(link.href)}
                  className="block text-sm hover:text-primary transition-colors"
                  data-editable-href={`companyLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <nav className="space-y-3">
              {config.legalLinks.map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => handleLinkClick(link.href)}
                  className="block text-sm hover:text-primary transition-colors"
                  data-editable-href={`legalLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 p-6 bg-card text-card-foreground rounded-lg">
          <div className="max-w-md">
            <h4 className="font-semibold mb-2">
              <span data-editable="newsletterTitle">{config.newsletterTitle}</span>
            </h4>
            <p className="text-sm mb-4">
              <span data-editable="newsletterDescription">{config.newsletterDescription}</span>
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder={config.newsletterPlaceholder}
                className="flex-1 px-3 py-2 text-sm bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                data-editable="newsletterPlaceholder"
              />
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <span data-editable="newsletterButtonText">{config.newsletterButtonText}</span>
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm">
            <span data-editable="copyrightText">{config.copyrightText}</span>
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {config.socialLinks.map((social, idx) => (
              <button
                key={idx}
                onClick={() => handleLinkClick(social.href)}
                className="p-2 hover:bg-accent hover:text-accent-foreground rounded-md transition-colors"
                aria-label={social.label}
                data-editable-href={`socialLinks[${idx}].href`}
                data-href={social.href}
              >
                {getSocialIcon(social.platform)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
