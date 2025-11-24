'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Zap, Shield, Rocket, Globe, Users } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: 'Powerful Features Built for Success',
  subtitle: 'Everything you need to accelerate your digital transformation',
  ctaText: 'Get Started Today',
  ctaHref: '/get-started',
  features: [
    {
      icon: 'Zap',
      title: 'Lightning Fast Performance',
      description:
        'Optimized infrastructure delivers blazing-fast load times and seamless user experiences across all devices.',
      badge: 'Performance',
    },
    {
      icon: 'Shield',
      title: 'Enterprise Security',
      description:
        'Bank-grade encryption and advanced security protocols protect your data with industry-leading standards.',
      badge: 'Security',
    },
    {
      icon: 'Rocket',
      title: 'Rapid Deployment',
      description:
        'Deploy your solutions in minutes, not hours. Our streamlined process gets you up and running instantly.',
      badge: 'Speed',
    },
    {
      icon: 'Globe',
      title: 'Global Scale',
      description:
        'Built for worldwide reach with CDN integration and multi-region support for optimal performance everywhere.',
      badge: 'Scale',
    },
    {
      icon: 'Users',
      title: 'Team Collaboration',
      description:
        'Advanced collaboration tools that keep your team synchronized and productive across all projects.',
      badge: 'Teamwork',
    },
    {
      icon: 'CheckCircle',
      title: '99.9% Uptime',
      description:
        'Reliable infrastructure with guaranteed uptime and 24/7 monitoring ensures your business never stops.',
      badge: 'Reliability',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Zap,
      Shield,
      Rocket,
      Globe,
      Users,
      CheckCircle,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || CheckCircle;
    return <IconComponent className="h-8 w-8 text-primary" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0 p-3 bg-primary/10 rounded-lg">
                    {getIcon(feature.icon)}
                  </div>
                  <div className="flex-1">
                    <Badge
                      variant="secondary"
                      className="bg-primary/10 text-primary border-primary/20 mb-3"
                    >
                      <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                    </Badge>
                  </div>
                </div>

                <h3 className="text-xl font-semibold mb-3">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 sm:p-12 max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-foreground">
              Ready to Transform Your Business?
            </h3>
            <p className="text-muted-foreground mb-8 text-lg">
              Join thousands of companies already using our platform to drive growth and innovation.
            </p>
            <Button
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
