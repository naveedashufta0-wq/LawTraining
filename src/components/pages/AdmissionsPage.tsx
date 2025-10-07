'use client';

import { motion } from 'motion/react';
import { Calendar, FileText, DollarSign, Clock, CheckCircle, ArrowRight, Download, Users, Award } from 'lucide-react';
import { ScrollAnimationWrapper } from '../useScrollAnimation';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Textarea } from '../ui/textarea';
import { Checkbox } from '../ui/checkbox';
import { useState } from 'react';

interface AdmissionsPageProps {
  onPageChange: (page: string) => void;
}

export function AdmissionsPage({ onPageChange }: AdmissionsPageProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    program: '',
    startDate: '',
    background: '',
    goals: '',
    newsletter: false
  });

  const programs = [
    {
      id: 'paralegal',
      title: 'Paralegal Certification',
      duration: '6 months',
      tuition: '$8,500',
      nextStart: 'March 15, 2024',
      requirements: [
        'High school diploma or equivalent',
        'Basic computer literacy',
        'Strong communication skills',
        'Background check required'
      ],
      financing: 'Payment plans available'
    },
    {
      id: 'intake',
      title: 'Legal Intake Specialist',
      duration: '4 months',
      tuition: '$6,500',
      nextStart: 'April 1, 2024',
      requirements: [
        'High school diploma or equivalent',
        'Customer service experience preferred',
        'Basic computer skills',
        'Professional references'
      ],
      financing: 'Employer sponsorship options'
    },
    {
      id: 'mediation',
      title: 'Mediation Certification',
      duration: '5 months',
      tuition: '$9,500',
      nextStart: 'February 20, 2024',
      requirements: [
        'Bachelor\'s degree preferred',
        '2+ years professional experience',
        'Conflict resolution interest',
        'Background check required'
      ],
      financing: 'Flexible payment options'
    },
    {
      id: 'arbitration',
      title: 'Arbitration Training',
      duration: '6 months',
      tuition: '$12,500',
      nextStart: 'January 30, 2024',
      requirements: [
        'Bachelor\'s degree required',
        '5+ years professional experience',
        'Legal/business background preferred',
        'Professional references required'
      ],
      financing: 'Corporate sponsorship available'
    }
  ];

  const applicationSteps = [
    {
      step: 1,
      title: 'Submit Application',
      description: 'Complete our online application form with your personal and professional information.',
      timeframe: '15 minutes'
    },
    {
      step: 2,
      title: 'Document Review',
      description: 'Upload required documents including transcripts, resume, and references.',
      timeframe: '3-5 business days'
    },
    {
      step: 3,
      title: 'Interview Process',
      description: 'Participate in a virtual interview to discuss your goals and program fit.',
      timeframe: '1 week'
    },
    {
      step: 4,
      title: 'Admission Decision',
      description: 'Receive your admission decision and enrollment information.',
      timeframe: '2-3 business days'
    },
    {
      step: 5,
      title: 'Enrollment',
      description: 'Complete enrollment paperwork and secure your spot in the program.',
      timeframe: '1 week'
    }
  ];

  const financingOptions = [
    {
      title: 'Payment Plans',
      description: 'Spread tuition costs over monthly payments',
      icon: <Calendar className="h-6 w-6" />,
      benefits: ['0% interest options', 'Flexible terms', 'No prepayment penalty']
    },
    {
      title: 'Employer Sponsorship',
      description: 'Many employers will sponsor employee training',
      icon: <Users className="h-6 w-6" />,
      benefits: ['Full tuition coverage', 'Guaranteed employment', 'Career advancement']
    },
    {
      title: 'Scholarships',
      description: 'Merit and need-based scholarship opportunities',
      icon: <Award className="h-6 w-6" />,
      benefits: ['Up to 50% tuition reduction', 'Academic excellence awards', 'Diversity scholarships']
    }
  ];

  const handleInputChange = (name: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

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
                  Start Your Journey Today
                </h1>
                <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                  Take the first step toward a rewarding career in the legal field. 
                  Our streamlined admissions process makes it easy to begin your transformation.
                </p>
              </motion.div>
            </div>
          </ScrollAnimationWrapper>
        </div>
      </section>

      {/* Application Process */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Simple Application Process
              </h2>
              <p className="text-xl text-muted-foreground">
                From application to enrollment in just 5 easy steps
              </p>
            </div>

            <div className="grid md:grid-cols-5 gap-8">
              {applicationSteps.map((step, index) => (
                <ScrollAnimationWrapper key={step.step} delay={index * 200}>
                  <div className="text-center">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="w-16 h-16 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-2xl font-bold glow"
                    >
                      {step.step}
                    </motion.div>
                    <h3 className="text-lg font-bold text-primary mb-2">{step.title}</h3>
                    <p className="text-muted-foreground text-sm mb-2">{step.description}</p>
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      {step.timeframe}
                    </Badge>
                  </div>
                </ScrollAnimationWrapper>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimationWrapper>

      {/* Programs Overview */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Choose Your Program
              </h2>
              <p className="text-xl text-muted-foreground">
                Select the certification program that aligns with your career goals
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {programs.map((program, index) => (
                <ScrollAnimationWrapper key={program.id} delay={index * 200}>
                  <Card className="hover-tilt glow h-full border-primary/20">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-4">
                        <CardTitle className="text-2xl text-primary">{program.title}</CardTitle>
                        <Badge className="bg-primary text-primary-foreground">{program.tuition}</Badge>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Clock size={16} />
                          <span>{program.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar size={16} />
                          <span>Next: {program.nextStart}</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="mb-6">
                        <h4 className="font-bold text-primary mb-3">Requirements:</h4>
                        <ul className="space-y-2">
                          {program.requirements.map((req) => (
                            <li key={req} className="flex items-center space-x-2">
                              <CheckCircle size={16} className="text-primary flex-shrink-0" />
                              <span className="text-sm text-foreground">{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mb-6">
                        <div className="flex items-center space-x-2 text-primary">
                          <DollarSign size={16} />
                          <span className="text-sm">{program.financing}</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full glow hover-tilt"
                        onClick={() => handleInputChange('program', program.id)}
                      >
                        Apply for This Program
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </ScrollAnimationWrapper>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimationWrapper>

      {/* Financing Options */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Financing Your Education
              </h2>
              <p className="text-xl text-muted-foreground">
                Multiple options to make your education affordable and accessible
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {financingOptions.map((option, index) => (
                <ScrollAnimationWrapper key={option.title} delay={index * 200}>
                  <Card className="hover-tilt glass h-full border-primary/20 text-center">
                    <CardContent className="p-8">
                      <div className="text-primary mb-4 flex justify-center">{option.icon}</div>
                      <h3 className="text-xl font-bold text-primary mb-4">{option.title}</h3>
                      <p className="text-muted-foreground mb-6">{option.description}</p>
                      <ul className="space-y-2 text-sm">
                        {option.benefits.map((benefit) => (
                          <li key={benefit} className="flex items-center justify-center space-x-2">
                            <CheckCircle size={14} className="text-primary" />
                            <span className="text-foreground">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </ScrollAnimationWrapper>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimationWrapper>

      {/* Application Form */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-card">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Submit Your Application
              </h2>
              <p className="text-xl text-muted-foreground">
                Take the first step toward your new career today
              </p>
            </div>

            <Card className="glass border-primary/20">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        required
                        className="mt-2 border-primary/10"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        required
                        className="mt-2 border-primary/10"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                        className="mt-2 border-primary/10"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        required
                        className="mt-2 border-primary/10"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="program">Program of Interest *</Label>
                      <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                        <SelectTrigger className="mt-2 border-primary/10">
                          <SelectValue placeholder="Select a program" />
                        </SelectTrigger>
                        <SelectContent>
                          {programs.map((program) => (
                            <SelectItem key={program.id} value={program.id}>
                              {program.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="startDate">Preferred Start Date</Label>
                      <Select value={formData.startDate} onValueChange={(value) => handleInputChange('startDate', value)}>
                        <SelectTrigger className="mt-2 border-primary/10">
                          <SelectValue placeholder="Select start date" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="march2024">March 15, 2024</SelectItem>
                          <SelectItem value="april2024">April 1, 2024</SelectItem>
                          <SelectItem value="may2024">May 15, 2024</SelectItem>
                          <SelectItem value="june2024">June 1, 2024</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="background">Professional Background</Label>
                    <Textarea
                      id="background"
                      value={formData.background}
                      onChange={(e) => handleInputChange('background', e.target.value)}
                      placeholder="Tell us about your educational and professional background..."
                      className="mt-2 border-primary/10"
                      rows={4}
                    />
                  </div>

                  <div>
                    <Label htmlFor="goals">Career Goals</Label>
                    <Textarea
                      id="goals"
                      value={formData.goals}
                      onChange={(e) => handleInputChange('goals', e.target.value)}
                      placeholder="What are your career goals and how will this program help you achieve them?"
                      className="mt-2 border-primary/10"
                      rows={4}
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="newsletter"
                      checked={formData.newsletter}
                      onCheckedChange={(checked) => handleInputChange('newsletter', checked as boolean)}
                    />
                    <Label htmlFor="newsletter" className="text-sm">
                      I would like to receive updates about programs and events
                    </Label>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button type="submit" className="glow hover-tilt flex-1">
                      Submit Application
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download Brochure
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      </ScrollAnimationWrapper>

      {/* CTA Section */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Questions About Admissions?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
              Our admissions team is here to help guide you through the process and answer any questions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                onClick={() => onPageChange('contact')}
              >
                Contact Admissions
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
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