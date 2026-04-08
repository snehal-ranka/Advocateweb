import {
  Shield,
  Briefcase,
  Heart,
  Building2,
  Home,
  Star,
  Award,
  Users,
  Clock,
  CheckCircle,
} from 'lucide-react'
import { LucideIcon } from 'lucide-react'

// Advocate Info
export const ADVOCATE_INFO = {
  name: 'Rajesh Kumar',
  title: 'Advocate & Legal Consultant',
  experience: '15+ Years',
  phone: '+91 7350 000000',
  email: 'rajesh@advocate.in',
  address: 'Nagpur, Maharashtra, India',
  description:
    'A dedicated legal professional with extensive experience in handling complex legal matters across multiple domains. Known for strategic thinking, meticulous attention to detail, and unwavering client commitment.',
  specialties: ['Criminal Law', 'Civil Law', 'Family Law', 'Corporate Law', 'Property Law'],
}

// Practice Areas
interface PracticeArea {
  id: string
  title: string
  description: string
  icon: LucideIcon
  details: string[]
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'criminal',
    title: 'Criminal Law',
    description: 'Expert defense and prosecution support in criminal matters',
    icon: Shield,
    details: [
      'Criminal defense and prosecution',
      'White collar crime',
      'Fraud and financial crimes',
      'Appeals and revisions',
    ],
  },
  {
    id: 'civil',
    title: 'Civil Law',
    description: 'Comprehensive civil litigation and dispute resolution',
    icon: Briefcase,
    details: [
      'Civil litigation',
      'Contract disputes',
      'Tort and damages',
      'Mediation and arbitration',
    ],
  },
  {
    id: 'family',
    title: 'Family Law',
    description: 'Sensitive handling of family law matters',
    icon: Heart,
    details: [
      'Divorce proceedings',
      'Child custody matters',
      'Inheritance and succession',
      'Family disputes',
    ],
  },
  {
    id: 'corporate',
    title: 'Corporate Law',
    description: 'Strategic advice for business entities',
    icon: Building2,
    details: [
      'Business formation and structuring',
      'Mergers and acquisitions',
      'Compliance and regulatory',
      'Employment law matters',
    ],
  },
  {
    id: 'property',
    title: 'Property Law',
    description: 'Protection of your real estate interests',
    icon: Home,
    details: [
      'Property disputes',
      'Real estate transactions',
      'Tenant rights',
      'Title and documentation',
    ],
  },
]

// Services
interface Service {
  id: string
  title: string
  description: string
  price: string
}

export const SERVICES: Service[] = [
  {
    id: 'consultation',
    title: 'Legal Consultation',
    description: 'Expert legal advice for your specific situation',
    price: 'Starting from ₹1,000',
  },
  {
    id: 'representation',
    title: 'Court Representation',
    description: 'Professional representation in court',
    price: 'Per case basis',
  },
  {
    id: 'documentation',
    title: 'Legal Documentation',
    description: 'Drafting and review of legal documents',
    price: 'Starting from ₹2,000',
  },
  {
    id: 'negotiation',
    title: 'Negotiation & Settlement',
    description: 'Strategic negotiation for settlement',
    price: 'Per case basis',
  },
  {
    id: 'research',
    title: 'Legal Research',
    description: 'Comprehensive legal research and case analysis',
    price: 'Hourly rate ₹500',
  },
  {
    id: 'compliance',
    title: 'Compliance Advisory',
    description: 'Business compliance and regulatory guidance',
    price: 'Per project basis',
  },
]

// Testimonials
interface Testimonial {
  id: string
  name: string
  title: string
  company: string
  message: string
  rating: number
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    title: 'Business Owner',
    company: 'Tech Innovations Pvt Ltd',
    message:
      'Rajesh\'s expertise in corporate law has been invaluable to our company. His strategic approach to contract negotiations saved us significant resources.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Amit Patel',
    title: 'Entrepreneur',
    company: 'Manufacturing Solutions',
    message:
      'Excellent legal guidance through a complex family matter. His compassion combined with legal expertise made the process manageable.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Anjali Desai',
    title: 'HR Manager',
    company: 'Corporate Services Ltd',
    message:
      'Quick response time and thorough legal analysis. Rajesh provided clear guidance on employment law matters affecting our workforce.',
    rating: 5,
  },
  {
    id: '4',
    name: 'Vikas Khanna',
    title: 'Property Developer',
    company: 'Real Estate Group',
    message:
      'Outstanding representation in property disputes. His knowledge of property law and keen attention to detail secured a favorable outcome.',
    rating: 5,
  },
]

// Blog Posts
interface BlogPost {
  id: string
  title: string
  excerpt: string
  date: string
  category: string
  readTime: string
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Understanding Criminal Law Rights in India',
    excerpt:
      'A comprehensive guide to your rights under the Indian Criminal Procedure Code and how to protect yourself...',
    date: '2024-03-15',
    category: 'Criminal Law',
    readTime: '5 min read',
  },
  {
    id: '2',
    title: 'Property Disputes: Prevention and Resolution',
    excerpt:
      'Learn common property disputes and effective strategies to resolve conflicts without lengthy litigation...',
    date: '2024-03-10',
    category: 'Property Law',
    readTime: '6 min read',
  },
  {
    id: '3',
    title: 'Divorce Process in India: Step-by-Step Guide',
    excerpt:
      'Everything you need to know about the divorce process, from filing to settlement in Indian courts...',
    date: '2024-03-05',
    category: 'Family Law',
    readTime: '7 min read',
  },
  {
    id: '4',
    title: 'Corporate Compliance Checklist for Small Businesses',
    excerpt:
      'Essential compliance requirements every small business should follow to avoid legal complications...',
    date: '2024-02-28',
    category: 'Corporate Law',
    readTime: '5 min read',
  },
  {
    id: '5',
    title: 'Tenant Rights and Responsibilities: A Complete Guide',
    excerpt:
      'Know your rights as a tenant and understand your legal responsibilities in rental agreements...',
    date: '2024-02-20',
    category: 'Property Law',
    readTime: '6 min read',
  },
  {
    id: '6',
    title: 'Contract Disputes: How to Protect Your Interests',
    excerpt:
      'Learn how to draft airtight contracts and what to do if disputes arise in contractual agreements...',
    date: '2024-02-15',
    category: 'Civil Law',
    readTime: '5 min read',
  },
]

// Why Choose Us
interface WhyChooseUsItem {
  icon: LucideIcon
  title: string
  description: string
}

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    icon: Star,
    title: 'Expert Experience',
    description: 'Over 15 years of experience serving clients with distinction',
  },
  {
    icon: Award,
    title: 'Proven Track Record',
    description: 'Hundreds of successful cases and satisfied clients',
  },
  {
    icon: Users,
    title: 'Client-Focused',
    description: 'Your interests are our top priority in every matter',
  },
  {
    icon: Clock,
    title: 'Responsive Service',
    description: 'Quick response times and continuous communication',
  },
  {
    icon: CheckCircle,
    title: 'Result-Oriented',
    description: 'Strategic approach focused on achieving your objectives',
  },
  {
    icon: Shield,
    title: 'Confidentiality',
    description: 'Strict adherence to client confidentiality and privilege',
  },
]

// Available Time Slots
export const TIME_SLOTS = [
  '09:00 AM',
  '09:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '02:00 PM',
  '02:30 PM',
  '03:00 PM',
  '03:30 PM',
  '04:00 PM',
  '04:30 PM',
]

// Consultation Types
export const CONSULTATION_TYPES = [
  { id: 'criminal', label: 'Criminal Law Consultation' },
  { id: 'civil', label: 'Civil Law Consultation' },
  { id: 'family', label: 'Family Law Consultation' },
  { id: 'corporate', label: 'Corporate Law Consultation' },
  { id: 'property', label: 'Property Law Consultation' },
  { id: 'general', label: 'General Legal Inquiry' },
]
