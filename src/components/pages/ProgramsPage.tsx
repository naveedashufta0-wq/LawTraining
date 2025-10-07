'use client';

import { motion } from 'motion/react';
import { Clock, Users, Award, CheckCircle, ArrowRight, BookOpen } from 'lucide-react';
import { ScrollAnimationWrapper } from '../useScrollAnimation';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ProgramsPageProps {
  onPageChange: (page: string) => void;
}

export function ProgramsPage({ onPageChange }: ProgramsPageProps) {
  const programs = [
    {
      id: 'paralegal',
      title: 'Paralegal Certification Program',
      subtitle: 'Comprehensive Legal Support Training',
      duration: '6 months',
      format: 'Hybrid (Online + On-site)',
      placement: '98%',
      avgSalary: '$52,000',
      image: 'https://images.unsplash.com/photo-1758518731462-d091b0b4ed0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBsYXclMjBvZmZpY2UlMjBtZWV0aW5nfGVufDF8fHx8MTc1OTQ2ODYyMnww&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Master the essential skills needed to excel as a paralegal in modern law firms, corporate legal departments, and government agencies.',
      curriculum: [
        'Legal Research & Writing',
        'Case Management Systems',
        'Civil Litigation Procedures',
        'Contract Law & Analysis',
        'Corporate Law Fundamentals',
        'Real Estate Law',
        'Family Law Basics',
        'Professional Ethics'
      ],
      certifications: ['NALA Certification Prep', 'State Bar Certification', 'CPE Credits'],
      careerPaths: ['Senior Paralegal', 'Legal Project Manager', 'Compliance Officer', 'Legal Consultant']
    },
    {
      id: 'intake',
      title: 'Legal Intake Specialist Training',
      subtitle: 'Client Relations & Case Assessment',
      duration: '4 months',
      format: 'Online with Virtual Simulations',
      placement: '94%',
      avgSalary: '$45,000',
      image: 'https://images.unsplash.com/photo-1755548413928-4aaeba7c740e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjbGFzc3Jvb20lMjB0cmFpbmluZyUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NTk0Njg2MjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Become the critical first point of contact for law firms, specializing in client communication, case screening, and initial legal assessments.',
      curriculum: [
        'Client Communication Skills',
        'Legal Case Screening',
        'Documentation & Records',
        'CRM Systems Management',
        'Conflict of Interest Checks',
        'Intake Interview Techniques',
        'Legal Ethics & Confidentiality',
        'Multi-language Communication'
      ],
      certifications: ['Legal Intake Specialist Certificate', 'Customer Service Excellence', 'HIPAA Compliance'],
      careerPaths: ['Senior Intake Specialist', 'Client Relations Manager', 'Legal Marketing Coordinator', 'Practice Administrator']
    },
    {
      id: 'mediation',
      title: 'Mediation Certification Program',
      subtitle: 'Alternative Dispute Resolution',
      duration: '5 months',
      format: 'Hybrid with Practical Sessions',
      placement: '92%',
      avgSalary: '$65,000',
      image: 'https://images.unsplash.com/photo-1758599543157-bc1a94fec33c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGhhbmRzaGFrZSUyMHBhcnRuZXJzaGlwfGVufDF8fHx8MTc1OTQxNjM0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Learn advanced conflict resolution techniques and become a certified mediator for civil, family, and commercial disputes.',
      curriculum: [
        'Mediation Theory & Practice',
        'Conflict Resolution Strategies',
        'Negotiation Techniques',
        'Family Mediation',
        'Commercial Dispute Resolution',
        'Cross-Cultural Mediation',
        'Ethical Standards',
        'Business Development'
      ],
      certifications: ['State Mediation Certification', 'Family Mediation Certificate', '40-Hour Basic Training'],
      careerPaths: ['Private Practice Mediator', 'Court-Appointed Mediator', 'Corporate Dispute Resolver', 'Family Mediation Specialist']
    },
    {
      id: 'arbitration',
      title: 'Arbitration Training Program',
      subtitle: 'Binding Dispute Resolution',
      duration: '6 months',
      format: 'Executive Format (Weekends)',
      placement: '90%',
      avgSalary: '$85,000',
      image: 'https://images.unsplash.com/photo-1749671232689-2f937a2dbb80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VydGhvdXNlJTIwanVzdGljZSUyMGxlZ2FsJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzU5NDIxOTI2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Master the complexities of arbitration procedures and become qualified to serve as an arbitrator in commercial and employment disputes.',
      curriculum: [
        'Arbitration Law & Procedures',
        'Evidence Rules in Arbitration',
        'Award Writing',
        'International Arbitration',
        'Employment Arbitration',
        'Construction Disputes',
        'Discovery Management',
        'Ethics & Professional Conduct'
      ],
      certifications: ['AAA Arbitrator Certification', 'International Arbitration Certificate', 'Specialized Industry Training'],
      careerPaths: ['Commercial Arbitrator', 'Employment Arbitrator', 'Construction Arbitrator', 'International Arbitrator']
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimationWrapper>
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
                  Professional Training Programs
                </h1>
                <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                  Comprehensive certification programs designed by industry experts to prepare you for 
                  high-demand careers in the legal sector. Real-world training, guaranteed outcomes.
                </p>
              </motion.div>
            </div>
          </ScrollAnimationWrapper>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {programs.map((program, index) => (
              <ScrollAnimationWrapper key={program.id} delay={index * 200}>
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-dense' : ''
                }`}>
                  {/* Image */}
                  <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="relative overflow-hidden rounded-2xl glow"
                    >
                      <ImageWithFallback
                        src={program.image}
                        alt={program.title}
                        className="w-full h-96 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-6 left-6 right-6">
                        <Badge className="mb-2 bg-primary text-primary-foreground">
                          {program.placement} Placement Rate
                        </Badge>
                        <h3 className="text-2xl font-bold text-white">{program.title}</h3>
                        <p className="text-white/90">{program.subtitle}</p>
                      </div>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                        {program.title}
                      </h2>
                      <p className="text-lg text-muted-foreground mb-6">
                        {program.description}
                      </p>
                    </div>

                    {/* Program Stats */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="glass p-4 rounded-lg border-primary/20">
                        <Clock className="h-5 w-5 text-primary mb-2" />
                        <p className="text-sm text-muted-foreground">Duration</p>
                        <p className="font-bold text-primary">{program.duration}</p>
                      </div>
                      <div className="glass p-4 rounded-lg border-primary/20">
                        <Award className="h-5 w-5 text-primary mb-2" />
                        <p className="text-sm text-muted-foreground">Avg. Salary</p>
                        <p className="font-bold text-primary">{program.avgSalary}</p>
                      </div>
                    </div>

                    {/* Key Features */}
                    <div>
                      <h4 className="font-bold text-primary mb-3">Key Curriculum Areas:</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {program.curriculum.slice(0, 6).map((item) => (
                          <div key={item} className="flex items-center space-x-2">
                            <CheckCircle size={16} className="text-primary flex-shrink-0" />
                            <span className="text-sm text-foreground">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button
                        className="glow hover-tilt"
                        onClick={() => onPageChange('admissions')}
                      >
                        Apply Now
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                        onClick={() => onPageChange('contact')}
                      >
                        Learn More
                      </Button>
                    </div>
                  </div>
                </div>
              </ScrollAnimationWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Program Comparison */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-primary mb-4">
                Compare Programs
              </h2>
              <p className="text-xl text-muted-foreground">
                Find the perfect program for your career goals
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-primary/20">
                    <th className="text-left p-4 text-primary">Program</th>
                    <th className="text-left p-4 text-primary">Duration</th>
                    <th className="text-left p-4 text-primary">Format</th>
                    <th className="text-left p-4 text-primary">Placement Rate</th>
                    <th className="text-left p-4 text-primary">Avg. Salary</th>
                  </tr>
                </thead>
                <tbody>
                  {programs.map((program) => (
                    <motion.tr
                      key={program.id}
                      whileHover={{ backgroundColor: 'rgba(212, 175, 55, 0.05)' }}
                      className="border-b border-primary/10"
                    >
                      <td className="p-4">
                        <div>
                          <p className="font-bold text-foreground">{program.title}</p>
                          <p className="text-sm text-muted-foreground">{program.subtitle}</p>
                        </div>
                      </td>
                      <td className="p-4 text-foreground">{program.duration}</td>
                      <td className="p-4 text-foreground">{program.format}</td>
                      <td className="p-4">
                        <Badge variant="secondary" className="bg-primary/10 text-primary">
                          {program.placement}
                        </Badge>
                      </td>
                      <td className="p-4 font-bold text-primary">{program.avgSalary}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </ScrollAnimationWrapper>

      {/* CTA Section */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Ready to Begin Your Career Transformation?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
              Join our next cohort and take the first step toward a rewarding career in the legal field.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                onClick={() => onPageChange('admissions')}
              >
                Start Application
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                onClick={() => onPageChange('contact')}
              >
                Schedule Info Session
              </Button>
            </div>
          </div>
        </section>
      </ScrollAnimationWrapper>
    </div>
  );
}