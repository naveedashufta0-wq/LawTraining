'use client';

import { motion } from 'motion/react';
import { Building2, Users, Award, TrendingUp, CheckCircle, ArrowRight, Star, Handshake } from 'lucide-react';
import { ScrollAnimationWrapper } from '../useScrollAnimation';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { AnimatedCounter } from '../AnimatedCounter';

interface EmployersPageProps {
  onPageChange: (page: string) => void;
}

export function EmployersPage({ onPageChange }: EmployersPageProps) {
  const benefits = [
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Pre-Screened Talent',
      description: 'Access to thoroughly vetted candidates who have completed rigorous training and assessment programs.'
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: 'Industry-Ready Skills',
      description: 'Graduates trained on current tools, technologies, and best practices used in modern legal environments.'
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: 'Reduced Training Costs',
      description: 'Hire professionals who are immediately productive, reducing onboarding time and training expenses.'
    },
    {
      icon: <Handshake className="h-8 w-8" />,
      title: 'Curriculum Partnership',
      description: 'Collaborate with us to ensure our training aligns perfectly with your firm\'s specific needs and standards.'
    }
  ];

  const partnerFirms = [
    { name: 'Morrison & Associates LLP', type: 'Corporate Law', employees: '250+', hires: '15' },
    { name: 'Pacific Legal Group', type: 'Litigation', employees: '120+', hires: '12' },
    { name: 'Heritage Family Law', type: 'Family Law', employees: '45+', hires: '8' },
    { name: 'Apex Corporate Solutions', type: 'Corporate', employees: '300+', hires: '22' },
    { name: 'Riverside Mediation Center', type: 'ADR', employees: '25+', hires: '6' },
    { name: 'Metropolitan Legal Services', type: 'General Practice', employees: '180+', hires: '18' }
  ];

  const partnershipTiers = [
    {
      title: 'Recruitment Partner',
      price: 'Free',
      description: 'Access our talent pool and job placement services',
      features: [
        'Access to graduate database',
        'Job posting privileges',
        'Resume screening services',
        'Interview coordination',
        'Placement guarantee'
      ]
    },
    {
      title: 'Curriculum Collaborator',
      price: 'Custom',
      description: 'Help shape our training programs to meet your needs',
      features: [
        'All Recruitment Partner benefits',
        'Curriculum input and review',
        'Guest lecture opportunities',
        'Internship program development',
        'Custom training modules',
        'Priority candidate access'
      ]
    },
    {
      title: 'Strategic Alliance',
      price: 'Partnership',
      description: 'Deep integration with long-term talent pipeline',
      features: [
        'All previous tier benefits',
        'Dedicated program cohorts',
        'Co-branded training programs',
        'Executive mentorship programs',
        'Continuing education partnerships',
        'Industry advisory board seat'
      ]
    }
  ];

  const testimonials = [
    {
      name: 'Jennifer Walsh',
      title: 'HR Director, Morrison & Associates LLP',
      content: 'Copper Canyon graduates consistently outperform other hires. Their practical training and professional readiness are unmatched.',
      rating: 5
    },
    {
      name: 'Michael Rodriguez',
      title: 'Managing Partner, Pacific Legal Group',
      content: 'The quality of candidates from Copper Canyon has transformed our hiring process. We now prefer their graduates over traditional routes.',
      rating: 5
    },
    {
      name: 'Sarah Chen',
      title: 'Operations Manager, Heritage Family Law',
      content: 'Working with Copper Canyon has solved our talent shortage. Their graduates hit the ground running from day one.',
      rating: 5
    }
  ];

  const stats = [
    { number: 150, suffix: '+', label: 'Partner Organizations' },
    { number: 95, suffix: '%', label: 'Employer Satisfaction' },
    { number: 30, suffix: '%', label: 'Faster Productivity' },
    { number: 85, suffix: '%', label: 'Retention Rate' }
  ];

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-card overflow-hidden">
        <div className="absolute inset-0 gradient-animate opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimationWrapper>
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
                  Partner with Excellence
                </h1>
                <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                  Connect with the most qualified legal professionals in the industry. 
                  Our graduates are trained specifically for the demands of modern legal practice.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="glow hover-tilt" onClick={() => onPageChange('contact')}>
                    Become a Partner
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    View Talent Pool
                  </Button>
                </div>
              </motion.div>
            </div>
          </ScrollAnimationWrapper>
        </div>
      </section>

      {/* Stats Section */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass p-6 rounded-lg border-primary/20"
                >
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                    <AnimatedCounter
                      end={stat.number}
                      suffix={stat.suffix}
                      duration={2000}
                    />
                  </div>
                  <p className="text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimationWrapper>

      {/* Benefits Section */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Why Partner with Us?
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Experience the difference that professionally trained, industry-ready talent makes for your organization.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {benefits.map((benefit, index) => (
                <ScrollAnimationWrapper key={benefit.title} delay={index * 200}>
                  <Card className="hover-tilt glow h-full border-primary/20">
                    <CardContent className="p-8">
                      <div className="text-primary mb-4">{benefit.icon}</div>
                      <h3 className="text-2xl font-bold text-primary mb-4">{benefit.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                    </CardContent>
                  </Card>
                </ScrollAnimationWrapper>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimationWrapper>

      {/* Partnership Tiers */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Partnership Opportunities
              </h2>
              <p className="text-xl text-muted-foreground">
                Choose the partnership level that best fits your organization's needs
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {partnershipTiers.map((tier, index) => (
                <ScrollAnimationWrapper key={tier.title} delay={index * 200}>
                  <Card className={`hover-tilt h-full border-primary/20 ${
                    index === 1 ? 'glow border-primary' : ''
                  }`}>
                    <CardHeader className="text-center pb-4">
                      <CardTitle className="text-2xl text-primary">{tier.title}</CardTitle>
                      <div className="text-3xl font-bold text-primary mt-2">{tier.price}</div>
                      <p className="text-muted-foreground mt-2">{tier.description}</p>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <ul className="space-y-3">
                        {tier.features.map((feature) => (
                          <li key={feature} className="flex items-center space-x-3">
                            <CheckCircle size={16} className="text-primary flex-shrink-0" />
                            <span className="text-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button 
                        className="w-full mt-6 glow hover-tilt"
                        onClick={() => onPageChange('contact')}
                      >
                        Get Started
                      </Button>
                    </CardContent>
                  </Card>
                </ScrollAnimationWrapper>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimationWrapper>

      {/* Current Partners */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Trusted by Leading Organizations
              </h2>
              <p className="text-xl text-muted-foreground">
                Join these industry leaders who trust us with their talent needs
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {partnerFirms.map((firm, index) => (
                <ScrollAnimationWrapper key={firm.name} delay={index * 100}>
                  <Card className="hover-tilt glass border-primary/20 p-6">
                    <div className="flex items-center justify-between mb-4">
                      <Building2 className="h-8 w-8 text-primary" />
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        {firm.hires} hires
                      </Badge>
                    </div>
                    <h3 className="font-bold text-primary text-lg mb-2">{firm.name}</h3>
                    <p className="text-muted-foreground mb-2">{firm.type}</p>
                    <p className="text-sm text-muted-foreground">{firm.employees} employees</p>
                  </Card>
                </ScrollAnimationWrapper>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimationWrapper>

      {/* Testimonials */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                What Our Partners Say
              </h2>
              <p className="text-xl text-muted-foreground">
                Hear from industry leaders about their experience with our graduates
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <ScrollAnimationWrapper key={testimonial.name} delay={index * 200}>
                  <Card className="glass hover-tilt h-full p-6 border-primary/20">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                        <span className="text-primary-foreground font-bold text-lg">
                          {testimonial.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-bold text-primary">{testimonial.name}</h4>
                        <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                      </div>
                    </div>
                    <p className="text-foreground italic mb-4">"{testimonial.content}"</p>
                    <div className="flex text-primary">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                  </Card>
                </ScrollAnimationWrapper>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimationWrapper>

      {/* CTA Section */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Ready to Transform Your Hiring?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
              Partner with Copper Canyon Institute and gain access to the most qualified 
              legal professionals in the industry.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                onClick={() => onPageChange('contact')}
              >
                Schedule Partnership Call
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                Request Information Package
              </Button>
            </div>
          </div>
        </section>
      </ScrollAnimationWrapper>
    </div>
  );
}