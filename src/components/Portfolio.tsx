import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, Eye, X, Clock, User, Target, Users, Lightbulb, Zap, TrendingUp, ArrowRight } from 'lucide-react'

interface UserPersona {
  name: string
  age: number
  occupation: string
  bio: string
  image: string
  painPoints: string[]
  goals: string[]
}

interface CaseStudyDetail {
  // Project Overview
  productImage: string
  description: string
  duration: string
  designApproach: string[]
  problem: string
  goal: string
  role: string
  responsibilities: string[]
  
  // Understanding the User
  userResearch: {
    summary: string
    painPoints: string[]
  }
  personas: UserPersona[]
  userJourneyMap: string
  
  // Design Process
  paperWireframes: string[]
  digitalWireframes?: string[]
  lofiPrototype?: string
  usabilityStudyFindings: string[]
  
  // Refining the Design
  mockups: string[]
  hifiPrototype: string
  accessibility: string[]
  
  // Going Forward
  takeaways: string[]
  nextSteps: string[]
}

interface Project {
  id: number
  title: string
  category: string
  description: string
  image: string
  tags: string[]
  githubUrl?: string
  liveUrl?: string
  caseStudy?: CaseStudyDetail
}

const Portfolio: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

 const projects: Project[] = [
    {
      id: 1,
      title: 'Kisan Mitra AI',
      category: 'Academic Projects',
      description: 'An AI-powered agricultural assistant helping farmers with crop management, disease detection, and farming recommendations.',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=500&h=300&fit=crop',
      tags: ['AI/ML', 'Agriculture Tech', 'React Native', 'Problem Solving'],
      caseStudy: {
        // Project Overview
        productImage: '/kisan_mitra_product.png',
        description: 'An AI-powered mobile application that helps farmers identify crop diseases, get treatment recommendations, and access agricultural expertise through their smartphones.',
        duration: '4 months (Jan 2024 - Apr 2024)',
        designApproach: [
          'Empathize with farmers through field research',
          'Define core problems affecting agricultural productivity',
          'Ideate AI-powered solutions for rural contexts',
          'Prototype mobile-first designs',
          'Test with real farmers and iterate'
        ],
        problem: 'Farmers in rural India struggle with early identification of crop diseases, leading to significant harvest losses. Limited access to agricultural experts and language barriers in existing digital solutions compound this problem.',
        goal: 'Create an accessible AI-powered tool that enables farmers to quickly identify crop diseases, understand treatment options, and improve their agricultural outcomes regardless of their technical literacy.',
        role: 'UI/UX Designer & Frontend Developer',
        responsibilities: [
          'Conduct user research with farmers',
          'Design user-friendly mobile interface',
          'Create multilingual user experience',
          'Develop React Native application',
          'Implement AI model integration',
          'Test and iterate based on farmer feedback'
        ],
        
        // Understanding the User
        userResearch: {
          summary: 'Conducted interviews with 25 farmers across different regions. Found that 80% struggle with disease identification, 70% lack access to agricultural experts, and 90% prefer visual and audio communication over text.',
          painPoints: [
            'Difficulty identifying crop diseases early',
            'Lack of access to agricultural experts',
            'Language barriers in existing digital tools',
            'Limited internet connectivity in rural areas',
            'Low technical literacy among farmers'
          ]
        },
        personas: [
          {
            name: 'Rajesh Kumar',
            age: 45,
            occupation: 'Small-scale farmer',
            bio: 'Owns 2 acres of farmland, primarily grows wheat and rice. Has basic smartphone usage skills.',
            painPoints: [
              'Cannot identify crop diseases until too late',
              'Relies on expensive consultants for advice',
              'Struggles with English-language apps'
            ],
            goals: [
              'Identify crop issues early',
              'Get affordable farming advice',
              'Increase crop yield and income'
            ],
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop'
          },
          {
            name: 'Priya Sharma',
            age: 32,
            occupation: 'Progressive farmer',
            bio: 'Tech-savvy farmer managing family farm. Interested in modern agricultural techniques.',
            painPoints: [
              'Wants to use technology but apps are not farmer-friendly',
              'Needs quick solutions during farming seasons',
              'Limited access to latest farming techniques'
            ],
            goals: [
              'Adopt modern farming techniques',
              'Increase productivity using technology',
              'Share knowledge with other farmers'
            ],
            image: 'https://images.unsplash.com/photo-1494790108755-2616b612b098?w=200&h=200&fit=crop'
          }
        ],
  userJourneyMap: '/kisan_mitra_user_journey_map.png',
        
        // Design Process
        paperWireframes: [
          '/kisan_mitra_paper_wireframes.png'
        ],
        digitalWireframes: [
          '/kisam_mitra_digitall_wireframe1.png',
          '/kisan_mitra_digital_wireframe2.png'
        ],
        lofiPrototype: '/kisanmitra_lofi.png',
        usabilityStudyFindings: [
          'Users preferred camera-first interaction over text input',
          'Voice instructions significantly improved task completion',
          'Local language support was critical for adoption',
          'Offline functionality was a key requirement',
          'Simple navigation reduced learning curve'
        ],
        
        // Refining the Design
        mockups: [
          '/kisan_mockup1.png',
          '/kisan_mocku2.png',
          '/kisan_moockup3.png'
        ],
        hifiPrototype: '/kisan_hifi.png',
        accessibility: [
          'High contrast colors for outdoor visibility',
          'Large touch targets for users with varying dexterity',
          'Voice commands for hands-free operation',
          'Simple iconography with text labels',
          'Support for screen readers'
        ],
        
        // Going Forward
        takeaways: [
          'User research in rural contexts requires different approaches',
          'Technical limitations can drive creative design solutions',
          'Local language support is not optional but essential',
          'AI interfaces need to be explainable and trustworthy',
          'Offline functionality is crucial for rural applications'
        ],
        nextSteps: [
          'Expand to more regional languages',
          'Add crop calendar and planning features',
          'Integrate with local agricultural supply chains',
          'Develop farmer community features',
          'Partner with agricultural extension services'
        ]
      }
    },
    {
      id: 2,
      title: 'Food Delivery App',
      category: 'Academic Projects',
      description: 'A comprehensive UX case study for a food delivery app completed as part of Google UX Design Professional Certificate.',
      image: '/FOod delivery cover.png',
      tags: ['Google UX', 'Mobile App', 'User Research', 'Prototyping'],
      caseStudy: {
  // Project Overview
  productImage: '/FOod delivery cover.png',
        description: 'A mobile food delivery application designed to provide quick, convenient meal ordering with focus on user experience and accessibility.',
        duration: '3 months (Course Project)',
        designApproach: [
          'Empathize through user interviews and surveys',
          'Define user needs and pain points',
          'Ideate solutions for seamless food ordering',
          'Prototype from low to high fidelity',
          'Test and validate design decisions'
        ],
        problem: 'Busy working professionals and students struggle to find convenient, quick meal options that fit their budget and dietary preferences. Existing food delivery apps often have complex interfaces and limited customization options.',
        goal: 'Design an intuitive food delivery app that simplifies the ordering process, provides clear pricing information, and accommodates various dietary preferences and budget constraints.',
        role: 'UX Designer (Individual Project)',
        responsibilities: [
          'Conduct user research and competitive analysis',
          'Create user personas and journey maps',
          'Design wireframes and prototypes',
          'Conduct usability testing',
          'Iterate based on user feedback',
          'Create final high-fidelity designs'
        ],
        
        // Understanding the User
        userResearch: {
          summary: 'Interviewed 15 participants aged 22-35, including working professionals and students. Key findings: 73% order food 2-3 times per week, 80% abandon apps due to complex checkout process, 67% want more dietary filtering options.',
          painPoints: [
            'Lengthy and complex ordering process',
            'Unclear pricing and hidden fees',
            'Limited dietary preference filters',
            'Poor food quality expectations vs reality',
            'Difficulty in tracking orders'
          ]
        },
        personas: [
          {
            name: 'Sarah Chen',
            age: 28,
            occupation: 'Marketing Manager',
            bio: 'Busy professional who frequently works late. Values convenience and healthy food options.',
            painPoints: [
              'Limited time for meal planning',
              'Wants healthy, quick meal options',
              'Frustrated by hidden delivery fees'
            ],
            goals: [
              'Order healthy meals quickly',
              'Know total cost upfront',
              'Reliable delivery timing'
            ],
            image: 'https://images.unsplash.com/photo-1494790108755-2616b612b098?w=200&h=200&fit=crop'
          },
          {
            name: 'Alex Rodriguez',
            age: 22,
            occupation: 'College Student',
            bio: 'Budget-conscious student looking for affordable meal options. Uses phone for everything.',
            painPoints: [
              'Limited budget for food delivery',
              'Wants to discover new affordable restaurants',
              'Needs clear pricing information'
            ],
            goals: [
              'Find budget-friendly meal options',
              'Split orders with roommates',
              'Quick ordering on mobile'
            ],
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop'
          }
        ],
        userJourneyMap: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
        
        // Design Process
        paperWireframes: [
          '/food app details one.png'
        ],
        
        usabilityStudyFindings: [
          'Users wanted to see total cost (including fees) before checkout',
          'Filter options were essential for dietary restrictions',
          'Progress indicators reduced anxiety during ordering',
          'Quick reorder functionality was highly valued',
          'Real-time order tracking improved satisfaction'
        ],
        
        // Refining the Design
        mockups: [
         '/food app home.png',
          '/food app search.png',
          '/food app details one.png'
        ],
        hifiPrototype: '/foodapp1 HIFI.png',
        accessibility: [
          'High contrast colors for readability',
          'Large touch targets (minimum 44px)',
          'Screen reader compatible labels',
          'Alternative text for all images',
          'Keyboard navigation support'
        ],
        
        // Going Forward
        takeaways: [
          'Transparency in pricing builds user trust',
          'Filtering and search capabilities are crucial',
          'User testing revealed unexpected pain points',
          'Progressive disclosure reduces cognitive load',
          'Accessibility considerations benefit all users'
        ],
        nextSteps: [
          'Add social features for group ordering',
          'Implement AI-powered meal recommendations',
          'Create loyalty program interface',
          'Add restaurant rating and review system',
          'Develop tablet version for larger screens'
        ]
      }
    },
    // --- New Projects Added Below ---
    {
      id: 3,
      title: 'Digital Invoicing App',
      category: 'Professional Projects',
      description: 'A web application for freelancers and small businesses to create, send, and track professional digital invoices seamlessly.',
      image: '/Thumbnail invoice application.jpg',
      tags: ['SaaS', 'FinTech', 'Web App', 'Workflow Optimization'],
      caseStudy: {
        // Project Overview
        productImage: '/Thumbnail invoice application.jpg',
        description: 'A streamlined SaaS platform for digital invoicing, focusing on simplicity and automation for solo entrepreneurs and small business owners.',
        duration: '5 months (May 2024 - Sep 2024)',
        designApproach: [
          'Analyze current invoicing tools and user friction points',
          'Map out the end-to-end invoicing lifecycle',
          'Prioritize a clear and intuitive creation flow',
          'Design for responsive web and mobile viewing',
          'Usability testing with target users (freelancers)'
        ],
        problem: 'Freelancers often use complex, desktop-heavy software or manual spreadsheets for invoicing, leading to errors, slow payment tracking, and wasted time on administrative tasks.',
        goal: 'Create a mobile-friendly, cloud-based invoicing app that reduces the time spent on administrative work and provides clear, actionable insights into payment status.',
        role: 'UX/UI Designer',
        responsibilities: [
          'Conduct user interviews with freelancers and small business owners',
          'Design the core invoice creation and sending flow',
          'Develop dashboard for payment tracking and analytics',
          'Ensure data security and clear information hierarchy',
          'Create high-fidelity mockups and design system'
        ],
        
        // Understanding the User
        userResearch: {
          summary: 'Interviewed 20 freelancers and 10 small business owners. Findings: 90% want real-time payment status, 75% find existing tools too complex, and the average time spent on creating a single invoice was 15 minutes.',
          painPoints: [
            'Time-consuming invoice creation',
            'Lack of real-time payment tracking',
            'Difficulty integrating with accounting software',
            'Unprofessional-looking PDF invoices',
            'Complex client management'
          ]
        },
        personas: [
          {
            name: 'Marco Rossi',
            age: 35,
            occupation: 'Freelance Web Developer',
            bio: 'Busy self-employed professional with multiple clients. Needs to send 5-10 invoices monthly and track recurring payments.',
            painPoints: [
              'Needs quick, templated invoice creation',
              'Forgets to follow up on late payments',
              'Wants easy tax reporting data'
            ],
            goals: [
              'Reduce time spent on invoicing to under 5 mins',
              'Automate payment reminders',
              'Maintain a professional brand image'
            ],
            image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=200&h=200&fit=crop'
          }
        ],
        userJourneyMap: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
        
  // Design Process
  paperWireframes: [],
  usabilityStudyFindings: [
          'The single-page invoice editor was confusing; broke it into a multi-step form.',
          'Users loved the dashboard’s "Payments Overdue" card.',
          'One-click duplicate invoice feature was essential for recurring clients.',
          'Needed clearer indicators for payment methods.'
        ],
        
        // Refining the Design
        mockups: [
         '/invoice platfoem Create Invoice.png',
         '/invoice pltform.png', 
         '/invoice platform revenur.png'

        ],
        hifiPrototype: '/digital invoice hifi.png',
        accessibility: [
          'WCAG AA compliance for color contrast',
          'Logical tab order for keyboard navigation',
          'Responsive design for mobile and desktop access'
        ],
        
        // Going Forward
        takeaways: [
          'Focusing on the *fastest* path to task completion is key for productivity apps.',
          'Information architecture is critical for finance dashboards.',
          'Clear, jargon-free language improves user trust.'
        ],
        nextSteps: [
          'Integrate popular payment gateways (Stripe, PayPal)',
          'Add expense tracking features',
          'Develop a client-facing portal for payment'
        ]
      }
    },
    {
      id: 4,
      title: 'Freelancing Job Website',
      category: 'Academic Projects',
      description: 'A platform connecting creative freelancers (designers, writers) with projects, prioritizing fair pay and transparent communication.',
      image: '/Freelance Thumbnail.png',
      tags: ['Job Board', 'Platform Design', 'Community', 'User Marketplace'],
      caseStudy: {
        // Project Overview
        productImage: '/Freelance Thumbnail.png',
        description: 'A niche freelance marketplace focused on creative industries, aiming to provide a better, more secure experience than existing large platforms.',
        duration: '3 months (Course Project)',
        designApproach: [
          'Competitive analysis of major freelance platforms',
          'Focus group interviews with freelancers and clients',
          'Iterative design for two distinct user flows (Client vs. Freelancer)',
          'Prototyping a robust search and filtering system'
        ],
        problem: 'Creative freelancers face high competition and low rates on general job boards, and clients struggle to find high-quality, specialized talent with clear portfolios.',
        goal: 'Design a platform that fosters a high-quality community, makes it easy for freelancers to showcase work and set fair rates, and simplifies the hiring process for clients.',
        role: 'UX Designer (Individual Project)',
        responsibilities: [
          'Design the Client Job Posting flow (defining needs)',
          'Design the Freelancer Profile and Application flow',
          'Create the dashboard for managing projects and payments',
          'Develop the search and recommendation algorithm interface'
        ],
        
        // Understanding the User
        userResearch: {
          summary: 'Surveyed 50 creative freelancers. 85% reported feeling undervalued on current platforms, 60% wished for a better portfolio display, and 70% were confused by complex bidding systems.',
          painPoints: [
            'Low hourly rates and aggressive bidding',
            'Difficulty vetting clients and projects',
            'Complex communication and payment tracking',
            'Poor visibility for specialized skills',
            'Non-transparent platform fees'
          ]
        },
        personas: [
          {
            name: 'Deepa Patel',
            age: 26,
            occupation: 'Illustrator & Designer',
            bio: 'Skilled freelance illustrator looking for project-based work that respects her creative process and rates.',
            painPoints: [
              'Needs clear contract terms and upfront payment protection',
              'Wants a clean, visual platform to showcase her portfolio',
              'Tired of generic job listings'
            ],
            goals: [
              'Find high-paying, creative projects',
              'Build a strong professional reputation',
              'Spend less time marketing and more time designing'
            ],
            image: 'https://images.unsplash.com/photo-1494790108755-2616b612b098?w=200&h=200&fit=crop'
          }
        ],
        userJourneyMap: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
        
  // Design Process
  paperWireframes: ['/freelance website digital wireframe.png'],
  digitalWireframes: ['/freelance website digital wireframe.png'],
  usabilityStudyFindings: [
          'Users struggled with the initial search filters; simplified them into clear categories.',
          'The integrated contract signing tool needed clearer legal language.',
          'Freelancers wanted a clear "Trust Score" for clients to vet them easily.'
        ],
        
        // Refining the Design
        mockups: [
         '/freelance mockup.png'
        ],
        hifiPrototype: '/freelance hifi.png',
        accessibility: [
          'Keyboard-only navigation support',
          'Focus states clearly defined',
          'Use of semantic HTML for screen readers'
        ],
        
        // Going Forward
        takeaways: [
          'Trust and transparency are the biggest drivers of platform adoption.',
          'Niche markets benefit from specialized features, not generalized ones.',
          'The dual-user design must be equally optimized for both client and freelancer.'
        ],
        nextSteps: [
          'Implement secure escrow and payment release system',
          'Build a community forum for freelancers to share tips',
          'Develop a mobile app for on-the-go communication'
        ]
      }
    },
    {
      id: 5,
      title: 'Travel Website',
      category: 'Academic Projects',
      description: 'A responsive travel planning website that helps users discover off-the-beaten-path destinations and plan personalized itineraries easily.',
      image: '/Travel app tempate.png',
      tags: ['Travel Tech', 'E-commerce', 'Responsive Design', 'Information Architecture'],
      caseStudy: {
        // Project Overview
        productImage: '/Travel app tempate.png',
        description: 'A travel planning and booking website designed for adventurous travelers who prefer unique experiences over crowded tourist spots.',
        duration: '4 months (Course Project)',
        designApproach: [
          'User interviews on travel planning habits and frustrations',
          'Competitive analysis of major travel booking sites',
          'Design an intuitive search and filtering experience',
          'Focus on rich, high-quality photography and inspirational content'
        ],
        problem: 'Mainstream travel websites prioritize commercial destinations, making it difficult for users to find unique, lesser-known travel experiences and build flexible, multi-stop itineraries.',
        goal: 'To create a platform that inspires unique travel, simplifies the creation of complex itineraries, and provides transparent booking options for flights, stays, and activities.',
        role: 'UX Designer',
        responsibilities: [
          'Design the Destination Discovery and Search pages',
          'Create the drag-and-drop Itinerary Builder tool',
          'Develop a seamless and trustworthy booking/checkout process',
          'Ensure the site is fully responsive across all devices'
        ],
        
        // Understanding the User
        userResearch: {
          summary: 'Conducted a survey of 40 avid travelers. 95% said they use multiple websites for a single trip, 80% struggle with itinerary planning, and 65% want more authentic, local travel options.',
          painPoints: [
            'Overwhelming number of options on large booking sites',
            'Inability to easily compare different itinerary options',
            'Hidden fees in the checkout process',
            'Lack of inspiration for unique destinations',
            'Difficulty booking multi-destination trips'
          ]
        },
        personas: [
          {
            name: 'Liam O’Connell',
            age: 30,
            occupation: 'Digital Nomad',
            bio: 'Travels frequently for extended periods, highly comfortable with technology. Needs flexibility and efficient planning tools.',
            painPoints: [
              'Needs to find unique, long-term stays (1+ month)',
              'Frustrated by websites pushing commercial tours',
              'Wants easy currency conversion and budget tracking'
            ],
            goals: [
              'Discover authentic cultural experiences',
              'Plan entire trips on a single platform',
              'Optimize travel time and budget'
            ],
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop'
          }
        ],
        userJourneyMap: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
        
        // Design Process
        paperWireframes: ['https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=600&h=400&fit=crop'],
        usabilityStudyFindings: [
          'The Itinerary Builder needed clearer drag-and-drop affordances.',
          'Users were drawn to high-quality images and video previews.',
          'The checkout process needed to prominently display all taxes and fees upfront for trust.'
        ],
        
        // Refining the Design
        mockups: [
          '/Travel mockup.png',
          '/Travel mockup2.png',
           '/Travel mockup3.png',
        ],
        hifiPrototype: '/Travel Hifi.png',
        accessibility: [
          'High legibility typography and generous line heights',
          'Clear visual hierarchy on busy search result pages',
          'Keyboard support for all interactive elements'
        ],
        
        // Going Forward
        takeaways: [
          'Inspirational content (photos, stories) is as important as functionality in travel tech.',
          'The core value proposition must be clearly communicated on the homepage.',
          'Simplifying complex data (like flight times/prices) is key to a good travel UX.'
        ],
        nextSteps: [
          'Integrate user-generated content and reviews',
          'Add a community forum for travelers to connect',
          'Develop a native mobile app with offline itinerary access'
        ]
      }
    },
    {
      id: 6,
      title: 'Startup Landing Page',
      category: 'Client Projects',
      description: 'A conversion-focused, mobile-first landing page design for a B2B SaaS product for task management and team collaboration.',
      image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=500&h=300&fit=crop',
      tags: ['Marketing', 'Conversion Rate Optimization', 'B2B SaaS', 'Mobile-First'],
      caseStudy: {
        // Project Overview
        productImage: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=800&h=500&fit=crop',
        description: 'A high-impact landing page to drive sign-ups for a new B2B project management software, focusing on clear value propositions and low friction.',
        duration: '1 month (Design Sprint)',
        designApproach: [
          'Define primary conversion goal (sign-up) and secondary goals (demo request)',
          'Competitive analysis of top SaaS landing pages',
          'Create a clear narrative arc: Problem -> Solution -> Features -> Social Proof -> CTA',
          'Mobile-first design and rigorous A/B testing mockups'
        ],
        problem: 'The startup needed a compelling online presence to validate its product idea and capture early-adopter sign-ups in a saturated market. The page needed to clearly articulate a complex value proposition simply.',
        goal: 'Design a landing page with a clear visual hierarchy that maximizes conversion rates for new sign-ups and effectively communicates the software’s core benefits to business decision-makers.',
        role: 'UI/UX Designer & CRO Specialist',
        responsibilities: [
          'Develop information architecture for high-impact content flow',
          'Design hero section with clear and compelling copy and visuals',
          'Create mockups for key feature blocks and social proof sections',
          'Optimize page layout for mobile readability and fast loading',
          'Design A/B test variations for primary Call-to-Action (CTA)'
        ],
        
        // Understanding the User
        userResearch: {
          summary: 'Based on client market research of 10 business owners. Findings: Attention span is low, they prioritize security and integration, and need pricing/value clarity within the first two scrolls.',
          painPoints: [
            'Overly complex task management systems',
            'Lack of clear integration with existing tools',
            'Concerns about data security and privacy',
            'Difficulty seeing ROI/pricing structure quickly',
            'Jargon-heavy marketing copy'
          ]
        },
        personas: [
          {
            name: 'Marcus Williams',
            age: 48,
            occupation: 'Small Business Owner',
            bio: 'Manages a team of 15. Primary concern is productivity and efficient tool adoption across his company.',
            painPoints: [
              'Does not have time to test complex software',
              'Needs to see social proof and testimonials',
              'Wants a clear, no-commitment free trial/demo'
            ],
            goals: [
              'Improve team efficiency by 20%',
              'Ensure easy tool adoption by all employees',
              'Make a fast, informed purchase decision'
            ],
            image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=200&h=200&fit=crop'
          }
        ],
        userJourneyMap: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
        
        // Design Process
        paperWireframes: ['https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=600&h=400&fit=crop'],
        usabilityStudyFindings: [
          'Initial copy was too long; shortened to punchy headlines.',
          'The placement of the primary CTA (Above-the-fold) was critical for initial mockups.',
          'Needed to use clearer iconography to represent features quickly.'
        ],
        
        // Refining the Design
        mockups: [
          '/startup1.png',
          '/startup 2 mockup.png',
          '/startup1.png'
        ],
        hifiPrototype: '/start up complete page.png',
        accessibility: [
          'Optimized for screen orientation changes on mobile',
          'Clear color-coding for primary actions',
          'High performance and fast load times (UX priority)'
        ],
        
        // Going Forward
        takeaways: [
          'The first fold of a landing page determines its success.',
          'Visual storytelling must instantly support the core value proposition.',
          'Trust signals (logos, testimonials) need to be strategically placed near CTAs.'
        ],
        nextSteps: [
          'Integrate heat-mapping and analytics tools for live user behavior data',
          'Develop different versions of the page for various marketing campaigns',
          'Expand to a multi-page website with a dedicated Pricing page'
        ]
      }
    }
  ]

  const categories = ['All', 'Professional Projects', 'Academic Projects']
  
  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory)

  const openCaseStudy = (project: Project) => {
    setSelectedProject(project)
    document.body.style.overflow = 'hidden'
  }

  const closeCaseStudy = () => {
    setSelectedProject(null)
    document.body.style.overflow = 'auto'
  }

  return (
    <div className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl lg:text-5xl font-display font-bold gradient-text mb-6">
            Portfolio & Case Studies
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Explore my design projects featuring comprehensive UX case studies, from problem identification 
            to solution implementation, following Google UX Design methodology.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full transition-all duration-300 font-medium ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:shadow-md border border-gray-200 dark:border-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                className="card group cursor-pointer hover:shadow-xl dark:hover:shadow-2xl transition-all duration-300"
                onClick={() => openCaseStudy(project)}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                layout
              >
                <div className="relative overflow-hidden rounded-t-lg mb-4">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex gap-2">
                        {project.liveUrl && (
                          <button 
                            className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                            title="View Live Project"
                            aria-label="View Live Project"
                          >
                            <ExternalLink size={16} />
                          </button>
                        )}
                        {project.githubUrl && (
                          <button 
                            className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                            title="View Source Code"
                            aria-label="View Source Code"
                          >
                            <Github size={16} />
                          </button>
                        )}
                        {project.caseStudy && (
                          <button 
                            className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                            title="View Case Study"
                            aria-label="View Case Study"
                          >
                            <Eye size={16} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                      project.category === 'AI/ML Projects' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' :
                      project.category === 'Academic Projects' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' :
                      project.category === 'Web Apps' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' :
                      'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300'
                    }`}>
                      {project.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-display font-semibold group-hover:text-primary-600 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs font-medium rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Case Study Modal */}
        <AnimatePresence>
          {selectedProject && selectedProject.caseStudy && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCaseStudy}
            >
              <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
              
              <motion.div
                className="relative bg-white dark:bg-gray-800 rounded-2xl max-w-6xl w-full max-h-[95vh] overflow-y-auto shadow-2xl"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 flex items-center justify-between rounded-t-2xl z-10">
                  <h1 className="text-3xl font-display font-bold gradient-text">{selectedProject.title}</h1>
                  <button
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                    onClick={closeCaseStudy}
                    title="Close Case Study"
                    aria-label="Close Case Study"
                  >
                    <X size={24} className="text-gray-600 dark:text-gray-300" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-8 space-y-12">
                  {/* 1. Project Overview */}
                  <section>
                    <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center text-white font-bold">1</div>
                      Project Overview
                    </h2>
                    
                    <div className="grid lg:grid-cols-2 gap-8 mb-8">
                      {/* Product Image */}
                      <div className="order-2 lg:order-1">
                        <img
                          src={selectedProject.caseStudy.productImage}
                          alt={`${selectedProject.title} product preview`}
                          className="mx-auto h-auto object-contain rounded-xl shadow-lg"
                        />
                      </div>
                      
                      {/* Product Details */}
                      <div className="order-1 lg:order-2 space-y-6">
                        <div>
                          <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-200">Product Description</h3>
                          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{selectedProject.caseStudy.description}</p>
                        </div>
                        
                        <div>
                          <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                            <Clock size={20} className="text-purple-600" />
                            Project Duration
                          </h3>
                          <p className="text-gray-600 dark:text-gray-300">{selectedProject.caseStudy.duration}</p>
                        </div>
                      </div>
                    </div>

                    {/* Design Approach */}
                    <div className="mb-8">
                      <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">My Design Approach (Google UX Professional Certificate)</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {selectedProject.caseStudy.designApproach.map((step, index) => (
                          <div key={index} className="flex items-center gap-3 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg">
                            <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                              {index + 1}
                            </div>
                            <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Problem, Goal, Role, Responsibilities */}
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                          <Target size={20} className="text-red-600" />
                          Problem
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">{selectedProject.caseStudy.problem}</p>
                        
                        <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                          <TrendingUp size={20} className="text-green-600" />
                          Goal
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{selectedProject.caseStudy.goal}</p>
                      </div>
                      
                      <div>
                        <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                          <User size={20} className="text-blue-600" />
                          My Role
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">{selectedProject.caseStudy.role}</p>
                        
                        <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-200">Responsibilities</h3>
                        <ul className="space-y-2">
                          {selectedProject.caseStudy.responsibilities.map((responsibility, index) => (
                            <li key={index} className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                              <ArrowRight size={16} className="text-purple-600 mt-1 flex-shrink-0" />
                              <span>{responsibility}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </section>

                  {/* 2. Understanding the User */}
                  <section>
                    <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center text-white font-bold">2</div>
                      Understanding the User
                    </h2>

                    {/* User Research */}
                    <div className="mb-8">
                      <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                        <Lightbulb size={20} className="text-yellow-600" />
                        User Research: Summary
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">{selectedProject.caseStudy.userResearch.summary}</p>
                      
                      <h4 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200">Pain Points</h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {selectedProject.caseStudy.userResearch.painPoints.map((point, index) => (
                          <div key={index} className="flex items-start gap-3 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                            <div className="flex-shrink-0 w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                              {index + 1}
                            </div>
                            <span className="text-gray-700 dark:text-gray-300">{point}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Personas */}
                    <div className="mb-8">
                      <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                        <Users size={20} className="text-green-600" />
                        Personas and Problem Statements
                      </h3>
                      <div className="grid lg:grid-cols-2 gap-6">
                        {selectedProject.caseStudy.personas.map((persona, index) => (
                          <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                            <div className="flex items-center gap-4 mb-4">
                              <img
                                src={persona.image}
                                alt={persona.name}
                                className="w-16 h-16 rounded-full object-cover"
                              />
                              <div>
                                <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">{persona.name}</h4>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Age: {persona.age} • {persona.occupation}</p>
                              </div>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{persona.bio}</p>
                            
                            <div className="grid md:grid-cols-2 gap-4">
                              <div>
                                <h5 className="font-semibold text-red-700 dark:text-red-300 mb-2">Pain Points</h5>
                                <ul className="space-y-1">
                                  {persona.painPoints.map((point, idx) => (
                                    <li key={idx} className="text-xs text-gray-600 dark:text-gray-300 flex items-start gap-1">
                                      <span className="text-red-500 mt-1">•</span>
                                      {point}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <h5 className="font-semibold text-green-700 dark:text-green-300 mb-2">Goals</h5>
                                <ul className="space-y-1">
                                  {persona.goals.map((goal, idx) => (
                                    <li key={idx} className="text-xs text-gray-600 dark:text-gray-300 flex items-start gap-1">
                                      <span className="text-green-500 mt-1">•</span>
                                      {goal}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* User Journey Map */}
                    <div className="mb-8">
                      <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">User Journey Map</h3>
                      <img
                        src={selectedProject.caseStudy.userJourneyMap}
                        alt="User Journey Map"
                        className="mx-auto h-auto object-contain rounded-xl shadow-lg"
                      />
                    </div>
                  </section>

                  {/* 3. Design Process */}
                  <section>
                    <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-teal-600 rounded-lg flex items-center justify-center text-white font-bold">3</div>
                      Design Process
                    </h2>

                    {/* Paper Wireframes */}
                    <div className="mb-8">
                      <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Paper Wireframes</h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        {selectedProject.caseStudy.paperWireframes.map((wireframe, index) => (
                          <img
                            key={index}
                            src={wireframe}
                            alt={`Paper wireframe ${index + 1}`}
                            className="mx-auto h-auto object-contain rounded-lg shadow-md"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Digital Wireframes (render only if provided) */}
                    {selectedProject.caseStudy.digitalWireframes && selectedProject.caseStudy.digitalWireframes.length > 0 && (
                      <div className="mb-8">
                        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Digital Wireframes</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                          {selectedProject.caseStudy.digitalWireframes.map((wireframe, index) => (
                            <img
                              key={index}
                              src={wireframe}
                              alt={`Digital wireframe ${index + 1}`}
                              className="mx-auto h-auto object-contain rounded-lg shadow-md"
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Lo-fi Prototype (render only if provided) */}
                    {selectedProject.caseStudy.lofiPrototype && (
                      <div className="mb-8">
                        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Low-Fidelity Prototype</h3>
                        <img
                          src={selectedProject.caseStudy.lofiPrototype}
                          alt="Low-fidelity prototype"
                          className="mx-auto h-auto object-contain rounded-lg shadow-md"
                        />
                      </div>
                    )}

                    {/* Usability Study Findings */}
                    <div className="mb-8">
                      <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                        <Zap size={20} className="text-orange-600" />
                        Usability Study: Findings
                      </h3>
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {selectedProject.caseStudy.usabilityStudyFindings.map((finding, index) => (
                          <div key={index} className="p-4 bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
                            <div className="flex items-start gap-3">
                              <div className="flex-shrink-0 w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                {index + 1}
                              </div>
                              <span className="text-sm text-gray-700 dark:text-gray-300">{finding}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* 4. Refining the Design */}
                  <section>
                    <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-pink-600 to-rose-600 rounded-lg flex items-center justify-center text-white font-bold">4</div>
                      Refining the Design
                    </h2>

                    {/* Mockups */}
                    <div className="mb-8">
                      <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Mockups</h3>
                      <div className="grid md:grid-cols-3 gap-6">
                        {selectedProject.caseStudy.mockups.map((mockup, index) => (
                          <img
                            key={index}
                            src={mockup}
                            alt={`Mockup ${index + 1}`}
                            className="mx-auto h-auto object-contain rounded-lg shadow-md hover:shadow-lg transition-shadow"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Hi-fi Prototype */}
                    <div className="mb-8">
                      <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">High-Fidelity Prototype</h3>
                      <img
                        src={selectedProject.caseStudy.hifiPrototype}
                        alt="High-fidelity prototype"
                        className="mx-auto h-auto object-contain rounded-lg shadow-md"
                      />
                    </div>

                    {/* Accessibility */}
                    <div className="mb-8">
                      <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Accessibility Considerations</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        {selectedProject.caseStudy.accessibility.map((consideration, index) => (
                          <div key={index} className="flex items-start gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                            <div className="flex-shrink-0 w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                              ✓
                            </div>
                            <span className="text-gray-700 dark:text-gray-300">{consideration}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* 5. Going Forward */}
                  <section>
                    <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">5</div>
                      Going Forward
                    </h2>

                    <div className="grid lg:grid-cols-2 gap-8">
                      {/* Takeaways */}
                      <div>
                        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                          <Lightbulb size={20} className="text-yellow-600" />
                          Takeaways
                        </h3>
                        <div className="space-y-3">
                          {selectedProject.caseStudy.takeaways.map((takeaway, index) => (
                            <div key={index} className="flex items-start gap-3 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                              <div className="flex-shrink-0 w-6 h-6 bg-yellow-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                {index + 1}
                              </div>
                              <span className="text-gray-700 dark:text-gray-300">{takeaway}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Next Steps */}
                      <div>
                        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                          <ArrowRight size={20} className="text-blue-600" />
                          Next Steps
                        </h3>
                        <div className="space-y-3">
                          {selectedProject.caseStudy.nextSteps.map((step, index) => (
                            <div key={index} className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                              <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                {index + 1}
                              </div>
                              <span className="text-gray-700 dark:text-gray-300">{step}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Project Links */}
                  <div className="flex gap-4 pt-8 border-t border-gray-200 dark:border-gray-600">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary inline-flex items-center gap-2"
                      >
                        <ExternalLink size={16} />
                        View Live Project
                      </a>
                    )}
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary inline-flex items-center gap-2"
                      >
                        <Github size={16} />
                        View Source Code
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default Portfolio