'use client';

import { motion } from 'motion/react';
import { ChevronDown, Search, BookOpen, Clock, DollarSign, Award, Users, Phone } from 'lucide-react';
import { ScrollAnimationWrapper } from '../useScrollAnimation';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { Badge } from '../ui/badge';
import { Card, CardContent } from '../ui/card';
import { useState } from 'react';

interface FAQPageProps {
  onPageChange: (page: string) => void;
}

export function FAQPage({ onPageChange }: FAQPageProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const faqCategories = [
    {
      id: 'programs',
      title: 'Programs & Curriculum',
      icon: <BookOpen className="h-5 w-5" />,
      questions: [
        {
          q: 'What programs do you offer?',
          a: 'We offer four comprehensive certification programs: Paralegal Certification (6 months), Legal Intake Specialist Training (4 months), Mediation Certification (5 months), and Arbitration Training (6 months). Each program is designed to provide industry-specific skills and real-world experience.'
        },
        {
          q: 'Are the programs accredited?',
          a: 'Yes, all our programs are accredited by the National Association for Legal Career Education (NALCE) and approved by state bar associations where applicable. Our Paralegal program meets American Bar Association guidelines, and our Mediation program fulfills state certification requirements.'
        },
        {
          q: 'What is the curriculum like?',
          a: 'Our curriculum combines theoretical knowledge with practical application. You\'ll work with real case studies, use industry-standard software, and complete hands-on projects. Each program includes ethics training, professional development, and career preparation components.'
        },
        {
          q: 'Can I switch between programs?',
          a: 'Yes, students can transfer between programs during the first 30 days with approval from our academic advisors. Some coursework may be transferable, and we\'ll work with you to create a smooth transition plan.'
        },
        {
          q: 'Do you offer continuing education?',
          a: 'Absolutely! We provide ongoing professional development courses, webinars, and workshops for graduates. Many of our continuing education credits are accepted by state bar associations and professional organizations.'
        }
      ]
    },
    {
      id: 'admissions',
      title: 'Admissions & Requirements',
      icon: <Users className="h-5 w-5" />,
      questions: [
        {
          q: 'What are the admission requirements?',
          a: 'Requirements vary by program. Generally, you need a high school diploma or equivalent, basic computer literacy, and strong communication skills. Some advanced programs require a bachelor\'s degree and professional experience. Background checks are required for most programs.'
        },
        {
          q: 'How long does the application process take?',
          a: 'The complete process typically takes 2-3 weeks from application submission to enrollment. This includes document review (3-5 days), interview scheduling and completion (1 week), admission decision (2-3 days), and enrollment completion (1 week).'
        },
        {
          q: 'Do you accept students year-round?',
          a: 'We have multiple start dates throughout the year. New cohorts begin every 6-8 weeks, giving you flexibility to start when it\'s convenient for you. Check our admissions page for specific program start dates.'
        },
        {
          q: 'Is there an age requirement?',
          a: 'Students must be at least 18 years old at the time of enrollment. We welcome students of all ages and backgrounds who are committed to pursuing a career in the legal field.'
        },
        {
          q: 'Can international students enroll?',
          a: 'Yes, we accept international students. However, our programs are designed for the U.S. legal system. International students should have strong English proficiency and may need to complete additional requirements depending on their visa status.'
        }
      ]
    },
    {
      id: 'schedule',
      title: 'Schedule & Format',
      icon: <Clock className="h-5 w-5" />,
      questions: [
        {
          q: 'What are the class schedules like?',
          a: 'We offer flexible scheduling options including evening classes (6-9 PM), weekend intensive sessions, and hybrid online/in-person formats. Most programs require 15-20 hours per week of study time, including class attendance and homework.'
        },
        {
          q: 'Are classes offered online?',
          a: 'Yes! We offer fully online, hybrid, and in-person options. Our online platform features live interactive sessions, recorded lectures for review, virtual labs, and 24/7 access to course materials. Online students receive the same quality education as in-person students.'
        },
        {
          q: 'How much time should I expect to dedicate to studies?',
          a: 'Plan for 15-20 hours per week total, including class time, assignments, and study. Full-time programs require 20-25 hours per week, while part-time options need 10-15 hours per week. We provide detailed time management guidance during orientation.'
        },
        {
          q: 'Can I work while attending the program?',
          a: 'Absolutely! Many of our students work full-time while completing their certification. Our flexible scheduling and online options are specifically designed to accommodate working professionals. We also offer career transition support.'
        },
        {
          q: 'What if I need to take a break from my studies?',
          a: 'We understand life happens. Students can request a leave of absence for up to 6 months for personal, medical, or family reasons. We\'ll work with you to create a plan for successfully returning to complete your program.'
        }
      ]
    },
    {
      id: 'costs',
      title: 'Tuition & Financial Aid',
      icon: <DollarSign className="h-5 w-5" />,
      questions: [
        {
          q: 'How much does each program cost?',
          a: 'Tuition ranges from $6,500 to $12,500 depending on the program. Paralegal Certification: $8,500, Legal Intake Specialist: $6,500, Mediation Certification: $9,500, Arbitration Training: $12,500. All materials and resources are included in tuition.'
        },
        {
          q: 'Do you offer payment plans?',
          a: 'Yes! We offer flexible payment plans with 0% interest options. You can spread payments over 6-12 months. We also accept employer sponsorship and offer early payment discounts. Our financial aid team will help you find the best option.'
        },
        {
          q: 'Are scholarships available?',
          a: 'We offer several scholarship opportunities including merit-based awards (up to 50% tuition), need-based assistance, diversity scholarships, and veteran discounts. Military personnel and their families receive a 20% tuition reduction.'
        },
        {
          q: 'Does employer sponsorship cover full tuition?',
          a: 'Many employers will sponsor full or partial tuition. We work directly with HR departments to facilitate sponsorship agreements. Some of our partner firms guarantee employment upon graduation for sponsored students.'
        },
        {
          q: 'What\'s included in the tuition?',
          a: 'Tuition includes all course materials, textbooks, software licenses, lab fees, career services, job placement assistance, and lifetime access to alumni resources. There are no hidden fees or additional costs.'
        }
      ]
    },
    {
      id: 'career',
      title: 'Career Services & Job Placement',
      icon: <Award className="h-5 w-5" />,
      questions: [
        {
          q: 'What is your job placement rate?',
          a: 'Our overall placement rate is 95% within 6 months of graduation. Rates vary by program: Paralegal (98%), Legal Intake Specialist (94%), Mediation (92%), and Arbitration (90%). We track placement for 12 months post-graduation.'
        },
        {
          q: 'What career services do you provide?',
          a: 'Comprehensive career support includes resume writing, interview preparation, job search strategies, networking events, employer introductions, salary negotiation coaching, and ongoing career counseling. Services are available throughout your program and after graduation.'
        },
        {
          q: 'Do you help with job placement?',
          a: 'Yes! We have dedicated placement specialists who work with our 150+ employer partners to match graduates with open positions. We also host job fairs, employer information sessions, and maintain an exclusive job board for our students and alumni.'
        },
        {
          q: 'What types of employers hire your graduates?',
          a: 'Our graduates work in law firms (small to large), corporate legal departments, government agencies, courts, mediation centers, arbitration organizations, insurance companies, and nonprofit legal aid organizations. Many also start their own practices.'
        },
        {
          q: 'What salaries can I expect after graduation?',
          a: 'Average starting salaries: Paralegals ($45,000-$55,000), Legal Intake Specialists ($38,000-$48,000), Mediators ($50,000-$70,000), and Arbitrators ($70,000-$95,000). Salaries vary by location, experience, and employer type. Many graduates see significant increases within 2 years.'
        }
      ]
    },
    {
      id: 'support',
      title: 'Student Support & Resources',
      icon: <Phone className="h-5 w-5" />,
      questions: [
        {
          q: 'What student support services are available?',
          a: 'We provide academic advising, tutoring services, technical support, mental health resources, career counseling, study groups, mentorship programs, and 24/7 access to online learning platforms. Each student is assigned a dedicated success coach.'
        },
        {
          q: 'How do I access course materials and resources?',
          a: 'All materials are available through our learning management system (LMS) accessible 24/7. This includes lectures, readings, assignments, grades, discussion forums, and additional resources. Mobile apps are available for iOS and Android.'
        },
        {
          q: 'Is there a student community or networking opportunities?',
          a: 'Yes! We have active student organizations, professional networking events, alumni associations, LinkedIn groups, local chapter meetups, and annual conferences. Building professional networks is a key part of our program.'
        },
        {
          q: 'What happens if I\'m struggling academically?',
          a: 'We provide early intervention through progress monitoring, one-on-one tutoring, study skills workshops, alternative assessment options, and extended deadlines when appropriate. Our goal is to ensure every student succeeds.'
        },
        {
          q: 'Do you offer alumni services?',
          a: 'Absolutely! Alumni enjoy lifetime career services, continuing education discounts, networking events, job placement assistance, professional development workshops, and access to our alumni directory and mentorship program.'
        }
      ]
    }
  ];

  const filteredFAQs = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(
      faq =>
        faq.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.a.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  const quickLinks = [
    { title: 'Application Process', action: () => onPageChange('admissions') },
    { title: 'Program Information', action: () => onPageChange('programs') },
    { title: 'Contact Admissions', action: () => onPageChange('contact') },
    { title: 'Schedule Info Session', action: () => onPageChange('contact') }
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
                  Frequently Asked Questions
                </h1>
                <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                  Find answers to common questions about our programs, admissions process, 
                  and career services. Can't find what you're looking for? Contact us directly.
                </p>
                
                {/* Search Bar */}
                <div className="mt-8 max-w-2xl mx-auto relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                  <Input
                    placeholder="Search frequently asked questions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-3 text-lg"
                  />
                </div>
              </motion.div>
            </div>
          </ScrollAnimationWrapper>
        </div>
      </section>

      {/* Quick Links */}
      <ScrollAnimationWrapper>
        <section className="py-12 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-4">
              {quickLinks.map((link, index) => (
                <motion.div key={link.title} whileHover={{ scale: 1.02 }}>
                  <Button
                    variant="outline"
                    className="w-full h-auto p-4 border-primary/20 hover:bg-primary hover:text-primary-foreground glow"
                    onClick={link.action}
                  >
                    {link.title}
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimationWrapper>

      {/* FAQ Categories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredFAQs.length === 0 ? (
            <ScrollAnimationWrapper>
              <Card className="text-center p-12 glass border-primary/20">
                <CardContent>
                  <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-primary mb-4">No Results Found</h3>
                  <p className="text-muted-foreground mb-6">
                    We couldn't find any FAQs matching your search. Try different keywords or browse our categories below.
                  </p>
                  <Button onClick={() => setSearchTerm('')} className="glow">
                    Clear Search
                  </Button>
                </CardContent>
              </Card>
            </ScrollAnimationWrapper>
          ) : (
            <div className="space-y-12">
              {filteredFAQs.map((category, categoryIndex) => (
                <ScrollAnimationWrapper key={category.id} delay={categoryIndex * 200}>
                  <div>
                    <div className="flex items-center space-x-3 mb-8">
                      <div className="text-primary">{category.icon}</div>
                      <h2 className="text-3xl font-bold text-primary">{category.title}</h2>
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        {category.questions.length} questions
                      </Badge>
                    </div>
                    
                    <Accordion type="single" collapsible className="space-y-4">
                      {category.questions.map((faq, index) => (
                        <AccordionItem
                          key={index}
                          value={`${category.id}-${index}`}
                          className="glass border-primary/20 rounded-lg px-6"
                        >
                          <AccordionTrigger className="text-left hover:text-primary hover:no-underline py-6">
                            <span className="text-lg font-medium">{faq.q}</span>
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                            {faq.a}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                </ScrollAnimationWrapper>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <ScrollAnimationWrapper>
        <section className="py-20 bg-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Still Have Questions?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
              Our admissions team is here to help! Get personalized answers to your questions 
              and learn more about how our programs can advance your career.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                onClick={() => onPageChange('contact')}
              >
                Contact Us
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                Schedule a Call
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                Live Chat Support
              </Button>
            </div>
          </div>
        </section>
      </ScrollAnimationWrapper>
    </div>
  );
}