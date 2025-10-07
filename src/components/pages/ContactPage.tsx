'use client';

import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Send, Calendar, MessageSquare, Users } from 'lucide-react';
import { ScrollAnimationWrapper } from '../useScrollAnimation';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { Badge } from '../ui/badge';
import { useState } from 'react';

interface ContactPageProps {
  onPageChange: (page: string) => void;
}

export function ContactPage({ onPageChange }: ContactPageProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    inquiryType: '',
    program: '',
    message: '',
    preferredContact: '',
    newsletter: false
  });

  const contactMethods = [
    {
      icon: <Phone className="h-8 w-8" />,
      title: 'Phone',
      details: '(555) 123-4567',
      description: 'Mon-Fri 8AM-8PM PST',
      action: 'Call Now'
    },
    {
      icon: <Mail className="h-8 w-8" />,
      title: 'Email',
      details: 'admissions@coppercanyon.edu',
      description: 'Response within 24 hours',
      action: 'Send Email'
    },
    {
      icon: <MessageSquare className="h-8 w-8" />,
      title: 'Live Chat',
      details: 'Available Now',
      description: 'Instant support online',
      action: 'Start Chat'
    },
    {
      icon: <Calendar className="h-8 w-8" />,
      title: 'Schedule Call',
      details: 'Book Consultation',
      description: '30-minute sessions available',
      action: 'Book Now'
    }
  ];

  const officeLocations = [
    {
      name: 'Main Campus',
      address: '1234 Legal Drive, San Francisco, CA 94105',
      phone: '(555) 123-4567',
      hours: 'Mon-Fri: 8AM-8PM, Sat: 9AM-5PM',
      programs: 'All Programs Available'
    },
    {
      name: 'Los Angeles Center',
      address: '5678 Justice Blvd, Los Angeles, CA 90210',
      phone: '(555) 234-5678',
      hours: 'Mon-Fri: 9AM-7PM, Sat: 10AM-4PM',
      programs: 'Paralegal & Intake Specialist'
    },
    {
      name: 'Online Campus',
      address: 'Virtual Learning Platform',
      phone: '(555) 345-6789',
      hours: '24/7 Access',
      programs: 'All Programs Online'
    }
  ];

  const teamMembers = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Director of Admissions',
      email: 'sjohnson@coppercanyon.edu',
      phone: '(555) 123-4567 ext. 101',
      specialization: 'Program Selection & Requirements'
    },
    {
      name: 'Michael Chen',
      role: 'Career Services Director',
      email: 'mchen@coppercanyon.edu',
      phone: '(555) 123-4567 ext. 102',
      specialization: 'Job Placement & Career Guidance'
    },
    {
      name: 'Jennifer Rodriguez',
      role: 'Financial Aid Coordinator',
      email: 'jrodriguez@coppercanyon.edu',
      phone: '(555) 123-4567 ext. 103',
      specialization: 'Scholarships & Payment Plans'
    }
  ];

  const handleInputChange = (name: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    // Handle form submission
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
                  Get in Touch
                </h1>
                <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                  Ready to transform your career? Our admissions team is here to guide you 
                  through every step of your journey to legal excellence.
                </p>
              </motion.div>
            </div>
          </ScrollAnimationWrapper>
        </div>
      </section>

      {/* Contact Methods */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Contact Us Today
              </h2>
              <p className="text-xl text-muted-foreground">
                Choose your preferred way to connect with our team
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contactMethods.map((method, index) => (
                <ScrollAnimationWrapper key={method.title} delay={index * 200}>
                  <Card className="hover-tilt glow h-full text-center border-primary/20">
                    <CardContent className="p-8">
                      <div className="text-primary mb-4 flex justify-center">{method.icon}</div>
                      <h3 className="text-xl font-bold text-primary mb-2">{method.title}</h3>
                      <p className="text-lg text-foreground mb-2">{method.details}</p>
                      <p className="text-sm text-muted-foreground mb-6">{method.description}</p>
                      <Button className="w-full glow hover-tilt">
                        {method.action}
                      </Button>
                    </CardContent>
                  </Card>
                </ScrollAnimationWrapper>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimationWrapper>

      {/* Contact Form */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-card">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Send Us a Message
              </h2>
              <p className="text-xl text-muted-foreground">
                Fill out the form below and we'll get back to you within 24 hours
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
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        required
                        className="mt-2"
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
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="mt-2"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="inquiryType">Type of Inquiry *</Label>
                      <Select value={formData.inquiryType} onValueChange={(value) => handleInputChange('inquiryType', value)}>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Select inquiry type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admissions">Admissions Information</SelectItem>
                          <SelectItem value="programs">Program Details</SelectItem>
                          <SelectItem value="financial">Financial Aid</SelectItem>
                          <SelectItem value="career">Career Services</SelectItem>
                          <SelectItem value="employer">Employer Partnership</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="program">Program of Interest</Label>
                      <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Select a program" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="paralegal">Paralegal Certification</SelectItem>
                          <SelectItem value="intake">Legal Intake Specialist</SelectItem>
                          <SelectItem value="mediation">Mediation Certification</SelectItem>
                          <SelectItem value="arbitration">Arbitration Training</SelectItem>
                          <SelectItem value="all">All Programs</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="preferredContact">Preferred Contact Method</Label>
                    <Select value={formData.preferredContact} onValueChange={(value) => handleInputChange('preferredContact', value)}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="How would you like us to contact you?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="email">Email</SelectItem>
                        <SelectItem value="phone">Phone</SelectItem>
                        <SelectItem value="text">Text Message</SelectItem>
                        <SelectItem value="any">Any Method</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="Tell us how we can help you..."
                      required
                      className="mt-2"
                      rows={6}
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="newsletter"
                      checked={formData.newsletter}
                      onCheckedChange={(checked) => handleInputChange('newsletter', checked as boolean)}
                    />
                    <Label htmlFor="newsletter" className="text-sm">
                      I would like to receive updates about programs, events, and career opportunities
                    </Label>
                  </div>

                  <Button type="submit" className="w-full glow hover-tilt" size="lg">
                    Send Message
                    <Send className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      </ScrollAnimationWrapper>

      {/* Office Locations */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Our Locations
              </h2>
              <p className="text-xl text-muted-foreground">
                Visit us in person or join us online from anywhere
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {officeLocations.map((location, index) => (
                <ScrollAnimationWrapper key={location.name} delay={index * 200}>
                  <Card className="hover-tilt glass h-full border-primary/20">
                    <CardHeader>
                      <CardTitle className="text-xl text-primary flex items-center">
                        <MapPin className="h-5 w-5 mr-2" />
                        {location.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Address</p>
                        <p className="text-foreground">{location.address}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Phone</p>
                        <p className="text-foreground">{location.phone}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Hours</p>
                        <p className="text-foreground">{location.hours}</p>
                      </div>
                      <div>
                        <Badge variant="secondary" className="bg-primary/10 text-primary">
                          {location.programs}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </ScrollAnimationWrapper>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimationWrapper>

      {/* Team Members */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Meet Our Team
              </h2>
              <p className="text-xl text-muted-foreground">
                Dedicated professionals here to support your success
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <ScrollAnimationWrapper key={member.name} delay={index * 200}>
                  <Card className="hover-tilt glass text-center border-primary/20">
                    <CardContent className="p-8">
                      <div className="w-20 h-20 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center">
                        <Users className="h-10 w-10 text-primary-foreground" />
                      </div>
                      <h3 className="text-xl font-bold text-primary mb-2">{member.name}</h3>
                      <p className="text-muted-foreground mb-4">{member.role}</p>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-center space-x-2">
                          <Mail className="h-4 w-4 text-primary" />
                          <span className="text-foreground">{member.email}</span>
                        </div>
                        <div className="flex items-center justify-center space-x-2">
                          <Phone className="h-4 w-4 text-primary" />
                          <span className="text-foreground">{member.phone}</span>
                        </div>
                      </div>
                      <Badge variant="secondary" className="mt-4 bg-primary/10 text-primary">
                        {member.specialization}
                      </Badge>
                    </CardContent>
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
              Ready to Get Started?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
              Don't wait to transform your career. Contact us today and take the first step 
              toward your future in the legal field.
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
              >
                Schedule Consultation
              </Button>
            </div>
          </div>
        </section>
      </ScrollAnimationWrapper>
    </div>
  );
}