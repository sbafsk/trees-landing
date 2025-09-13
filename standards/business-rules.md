# Business Rules & Domain Logic - Trees Software Landing Page

> **AI Context**: This is the single source of truth for business rules.
> For current status: see `../docs/status/progress.yaml`
> For system overview: see `../docs/architecture/overview.md`

## Business Rules Overview

Trees Software Landing Page implements specific business rules to ensure effective lead generation, user experience, and brand representation for the Trees Software company.

## Core Business Rules

### Brand Representation

#### Visual Identity
- **Logo Usage**: Trees Software logo (three green trees) must be prominently displayed in header
- **Color Scheme**: Forest green theme (#2D5016 primary, #7CB342 secondary) must be consistent
- **Typography**: Professional fonts (Inter or similar) for readability and trust
- **Imagery**: Forest/nature-inspired elements throughout the design

#### Brand Messaging
- **Value Proposition**: "Transform Your Ideas Into Powerful Software Solutions"
- **Geographic Identity**: Always mention "From Uruguay to the World"
- **Quality Focus**: Emphasize 95%+ client satisfaction rate
- **Technology Leadership**: Highlight modern tech stack (Next.js 15, React, TypeScript)

### Content Standards

#### Service Descriptions
- **Custom Web Development**: Must mention Next.js, React, TypeScript
- **Mobile App Development**: Must highlight Flutter cross-platform capabilities
- **SaaS Platforms**: Emphasize scalability and modern architecture
- **E-commerce Solutions**: Include payment integration and order management
- **Business Tools**: Mention CRM, booking systems, project management

#### Portfolio Showcase
- **Live Projects**: Only display projects that are currently live and functional
- **Client Work**: Showcase barber_time, fat_free_crm, booking systems
- **Internal Projects**: Highlight maicemita-site, personal-site
- **Technology Stack**: Each project must show relevant technologies used

### Lead Generation Rules

#### Contact Form
- **Required Fields**: Name, email, project type, message
- **Email Validation**: Must use proper email format validation
- **Message Length**: Minimum 20 characters, maximum 1000 characters
- **Response Time**: Set expectation of response within 24 hours

#### Call-to-Action Standards
- **Primary CTA**: "Start Your Project" - leads to contact form
- **Secondary CTA**: "View Portfolio" - leads to portfolio section
- **Contact CTA**: "Get Free Consultation" - emphasizes no-cost initial consultation
- **Urgency**: Include "Ready to grow your business?" messaging

### Quality Assurance Rules

#### Performance Standards
- **Load Time**: Must load in under 3 seconds on desktop
- **Mobile Optimization**: Must be fully responsive and mobile-first
- **Accessibility**: WCAG 2.1 AA compliance required
- **SEO**: Proper meta tags, structured data, semantic HTML

#### Content Quality
- **Grammar**: All content must be professionally written and error-free
- **Accuracy**: All project information must be current and verified
- **Consistency**: Terminology and messaging consistent throughout
- **Localization**: Consider Spanish/English bilingual support for Latin American market

## Business Process Rules

### Client Inquiry Workflow

#### Initial Contact
```typescript
interface ClientInquiry {
  name: string;
  email: string;
  projectType: 'web' | 'mobile' | 'saas' | 'ecommerce' | 'other';
  message: string;
  budget?: 'under-10k' | '10k-25k' | '25k-50k' | '50k+';
  timeline?: 'urgent' | '1-3months' | '3-6months' | '6months+';
}

const validateInquiry = (inquiry: ClientInquiry): ValidationResult => {
  const errors: string[] = [];
  
  // Required field validation
  if (!inquiry.name || inquiry.name.length < 2) {
    errors.push('Name must be at least 2 characters');
  }
  
  if (!inquiry.email || !isValidEmail(inquiry.email)) {
    errors.push('Valid email address required');
  }
  
  if (!inquiry.message || inquiry.message.length < 20) {
    errors.push('Message must be at least 20 characters');
  }
  
  if (inquiry.message && inquiry.message.length > 1000) {
    errors.push('Message must be under 1000 characters');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};
```

#### Response Protocol
- **Acknowledgment**: Automatic email confirmation within 5 minutes
- **Initial Response**: Personal response within 24 hours
- **Follow-up**: Schedule consultation call within 48 hours
- **Proposal**: Send detailed proposal within 5 business days

### Portfolio Management Rules

#### Project Display Criteria
- **Live Status**: Only show projects that are currently live and accessible
- **Client Approval**: Client projects require explicit permission to display
- **Quality Standard**: Projects must meet Trees Software quality standards
- **Recency**: Projects should be from the last 3 years maximum

#### Case Study Requirements
```typescript
interface PortfolioProject {
  name: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  category: 'web' | 'mobile' | 'saas' | 'ecommerce';
  status: 'live' | 'development' | 'maintenance';
  clientType: 'internal' | 'client' | 'experimental';
  displayApproved: boolean;
}

const canDisplayProject = (project: PortfolioProject): boolean => {
  return (
    project.displayApproved &&
    project.status === 'live' &&
    (project.clientType === 'internal' || project.clientType === 'client')
  );
};
```

## Conversion Optimization Rules

### Trust Building Elements

#### Social Proof
- **Client Testimonials**: Display when available (future enhancement)
- **Project Count**: Highlight total number of completed projects
- **Technology Expertise**: Show 90% TypeScript adoption rate
- **Success Rate**: Emphasize 100% project completion rate

#### Credibility Indicators
- **Geographic Presence**: Mention Uruguay headquarters
- **International Reach**: Highlight global client base
- **Technology Leadership**: Modern tech stack demonstration
- **Quality Standards**: 95%+ client satisfaction rate

### User Experience Rules

#### Navigation Standards
- **Single Page**: Landing page should be single-page scroll design
- **Smooth Scrolling**: Implement smooth scroll between sections
- **Mobile Menu**: Hamburger menu for mobile devices
- **Contact Access**: Contact information accessible from any section

#### Information Architecture
```typescript
interface LandingPageSection {
  id: string;
  title: string;
  order: number;
  required: boolean;
  content: SectionContent;
}

const requiredSections: LandingPageSection[] = [
  { id: 'hero', title: 'Hero', order: 1, required: true, content: 'value_proposition' },
  { id: 'services', title: 'Services', order: 2, required: true, content: 'service_grid' },
  { id: 'why-choose-us', title: 'Why Choose Us', order: 3, required: true, content: 'benefits' },
  { id: 'portfolio', title: 'Portfolio', order: 4, required: true, content: 'project_showcase' },
  { id: 'technology', title: 'Technology', order: 5, required: true, content: 'tech_stack' },
  { id: 'contact', title: 'Contact', order: 6, required: true, content: 'contact_form' }
];
```

## Content Management Rules

### Update Frequency
- **Project Status**: Update portfolio quarterly
- **Technology Stack**: Update when new technologies adopted
- **Company Information**: Update annually or when significant changes occur
- **Contact Information**: Verify monthly for accuracy

### Content Approval Workflow
- **Technical Content**: Requires technical lead approval
- **Business Content**: Requires business owner approval
- **Legal Content**: Requires legal review for compliance claims
- **Client Information**: Requires explicit client approval

## SEO and Marketing Rules

### Search Engine Optimization
- **Meta Title**: "Trees Software - Custom Web & Mobile App Development from Uruguay"
- **Meta Description**: Emphasize modern technologies, Uruguay location, global reach
- **Keywords**: Focus on "software development Uruguay", "custom web applications", "mobile app development"
- **Structured Data**: Implement Organization schema markup

### Analytics and Tracking
- **Goal Tracking**: Track contact form submissions as primary conversion
- **User Behavior**: Monitor scroll depth and section engagement
- **Performance**: Track page load times and user experience metrics
- **Lead Quality**: Monitor inquiry type and conversion rates

## Security and Privacy Rules

### Data Protection
- **Contact Form**: Implement HTTPS and input validation
- **Privacy Policy**: Clear statement on data usage
- **GDPR Compliance**: Respect EU visitor privacy rights
- **Analytics**: Implement privacy-friendly analytics

### Content Security
- **Input Sanitization**: All user inputs must be sanitized
- **XSS Prevention**: Implement content security policy
- **Form Protection**: Include CSRF protection for contact forms
- **Image Optimization**: Optimize images for performance and security

## Related Documentation

- [Project Overview](../docs/index.md)
- [System Architecture](../docs/architecture/overview.md)
- [Current Status](../docs/status/progress.yaml)
- [Coding Standards](coding.md)
- [Architectural Patterns](patterns.md)