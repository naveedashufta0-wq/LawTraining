'use client';

import { motion } from 'motion/react';
import { ChevronDown, BookOpen, Users, Award, TrendingUp, Star, ArrowRight } from 'lucide-react';
import { ScrollAnimationWrapper } from '../useScrollAnimation';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { AnimatedCounter } from '../AnimatedCounter';
import { TestimonialSlider } from '../TestimonialSlider';

interface HomePageProps {
  onPageChange: (page: string) => void;
}

export function HomePage({ onPageChange }: HomePageProps) {
  const stats = [
    { number: 95, suffix: '%', label: 'Graduate Employment Rate' },
    { number: 150, suffix: '+', label: 'Partner Law Firms' },
    { number: 2500, suffix: '+', label: 'Successful Graduates' },
    { number: 6, suffix: ' months', label: 'Average Program Length' },
  ];

  const programs = [
    {
      title: 'Paralegal Certification',
      description: 'Comprehensive training in legal research, document preparation, and case management.',
      duration: '6 months',
      placement: '98%',
      image: 'https://images.unsplash.com/photo-1758518731462-d091b0b4ed0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBsYXclMjBvZmZpY2UlMjBtZWV0aW5nfGVufDF8fHx8MTc1OTQ2ODYyMnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Intake Specialist Training',
      description: 'Master client communication, case screening, and initial consultation processes.',
      duration: '4 months',
      placement: '94%',
      image: 'https://images.unsplash.com/photo-1755548413928-4aaeba7c740e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjbGFzc3Jvb20lMjB0cmFpbmluZyUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NTk0Njg2MjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Mediation Certification',
      description: 'Learn conflict resolution techniques and alternative dispute resolution methods.',
      duration: '5 months',
      placement: '92%',
      image: 'https://images.unsplash.com/photo-1758599543157-bc1a94fec33c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGhhbmRzaGFrZSUyMHBhcnRuZXJzaGlwfGVufDF8fHx8MTc1OTQxNjM0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Arbitration Training',
      description: 'Develop expertise in binding dispute resolution and arbitration procedures.',
      duration: '6 months',
      placement: '90%',
      image: 'https://images.unsplash.com/photo-1749671232689-2f937a2dbb80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VydGhvdXNlJTIwanVzdGljZSUyMGxlZ2FsJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzU5NDIxOTI2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Senior Paralegal at Whitman & Associates',
      content: 'The program exceeded my expectations. Within 3 months of graduation, I landed my dream job at a top-tier firm.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=100&h=100&fit=crop&crop=face',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Legal Director at Corporate Solutions Inc.',
      content: 'Copper Canyon graduates are consistently our best hires. Their practical training is unmatched in the industry.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      rating: 5,
    },
    {
      name: 'Jennifer Rodriguez',
      role: 'Certified Mediator',
      content: 'The mediation program transformed my career. I now run my own practice helping families resolve disputes.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      rating: 5,
    },
    {
      name: 'David Thompson',
      role: 'Court Administrator',
      content: 'The arbitration training provided me with the skills needed to excel in dispute resolution. Highly recommended!',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      rating: 5,
    },
    {
      name: 'Lisa Anderson',
      role: 'Legal Intake Specialist',
      content: 'The comprehensive curriculum and hands-on experience prepared me perfectly for my current role in client relations.',
      avatar: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=100&h=100&fit=crop&crop=face',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden gradient-animate">
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content Column */}
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="space-y-8"
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-6xl font-bold leading-tight">
                <span className="typewriter text-primary">Transform Your Future</span>
                <br />
                <span className="text-white">in Legal Excellence</span>
              </h1>
              
              <p className="text-lg sm:text-xl lg:text-2xl text-white/90 leading-relaxed">
                Join the premier training institute for paralegals, intake specialists, mediators, and arbitrators. 
                Where education meets real-world success.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="glow hover-zoom px-8 py-4 text-lg"
                  onClick={() => onPageChange('programs')}
                >
                  Explore Programs
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                
                <Button
                  variant="outline"
                  size="lg"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  onClick={() => onPageChange('employers')}
                >
                  Partner With Us
                </Button>
              </div>
            </motion.div>

            {/* Image Column */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-2xl border-2 border-primary/30 shadow-2xl shadow-primary/20">
                <ImageWithFallback
                  src="https://plus.unsplash.com/premium_photo-1698084059560-9a53de7b816b?q=80&w=811&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Courthouse - Justice and Legal Excellence"
                  className="w-full h-[400px] sm:h-[500px] lg:h-[600px] object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator - Moved to bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-primary"
          >
            <ChevronDown size={32} />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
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

      {/* Programs Section */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Professional Programs
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Industry-leading training programs designed by legal professionals, 
                for legal professionals. Real skills for real careers.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {programs.map((program, index) => (
                <ScrollAnimationWrapper key={program.title} delay={index * 100}>
                  <Card className="hover-zoom glow h-full overflow-hidden bg-card border-primary/20">
                    <div className="aspect-video overflow-hidden">
                      <ImageWithFallback
                        src={program.image}
                        alt={program.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                      />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-primary mb-3">{program.title}</h3>
                      <p className="text-muted-foreground mb-4">{program.description}</p>
                      
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-primary">Duration: {program.duration}</span>
                        <span className="text-primary">Placement: {program.placement}</span>
                      </div>
                    </CardContent>
                  </Card>
                </ScrollAnimationWrapper>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button
                size="lg"
                onClick={() => onPageChange('programs')}
                className="glow hover-zoom"
              >
                View All Programs
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </section>
      </ScrollAnimationWrapper>

      {/* Testimonials Section */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Success Stories
              </h2>
              <p className="text-xl text-muted-foreground">
                Hear from our graduates and industry partners
              </p>
            </div>

            <TestimonialSlider testimonials={testimonials} />
          </div>
        </section>
      </ScrollAnimationWrapper>

      {/* CTA Section */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
              Join thousands of successful graduates who have transformed their careers 
              through our industry-leading programs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                onClick={() => onPageChange('admissions')}
              >
                Apply Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                onClick={() => onPageChange('contact')}
              >
                Schedule a Consultation
              </Button>
            </div>
          </div>
        </section>
      </ScrollAnimationWrapper>
    </div>
  );
}