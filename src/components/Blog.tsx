import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Clock, ArrowRight, BookOpen, X } from 'lucide-react'

interface BlogPost {
  id: number
  title: string
  excerpt: string
  category: string
  readTime: string
  date: string
  image: string
  content: string
}

const Blog: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null)
  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: 'My Journey to Google UX Certification: A Fresher\'s Perspective',
      excerpt: 'Sharing my experience completing the Google UX Design Professional Certificate and key learnings along the way.',
      category: 'Career Journey',
      readTime: '5 min read',
      date: 'Sep 20, 2025',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
      content: `
        <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=400&fit=crop" alt="Study setup with laptop and notebooks" class="blog-image" />
        
        <h3>My UX Journey Begins</h3>
        <p>As a computer science student with a passion for creating intuitive user experiences, I decided to pursue the Google UX Design Professional Certificate to complement my technical skills. This journey has been transformative, not just in terms of learning design principles, but in understanding how technology and user experience intersect.</p>
        
        <p>The decision wasn't made lightly. I had been coding for several years, building applications and websites, but I often found myself frustrated when users couldn't navigate my creations intuitively. That's when I realized that great technology isn't just about clean code – it's about creating meaningful experiences for real people.</p>
        
        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop" alt="UX design process diagram on a whiteboard" class="blog-image" />
        
        <h3>Why I Chose UX Design</h3>
        <p>My interest in UX design sparked from my involvement in developing applications like Kisan Mitra AI. I realized that having great technology isn't enough – it needs to be accessible and intuitive for users. This realization led me to explore the human side of technology.</p>
        
        <p>During my computer science studies, I noticed a gap between what we learned in class and what users actually needed. We focused on algorithms, data structures, and system design, but rarely discussed how our code would impact real people's lives. UX design bridged this gap beautifully.</p>
        
        <blockquote>
          "Great design is not just what it looks like – great design is how it works." This quote by Steve Jobs perfectly captures why I fell in love with UX design.
        </blockquote>
        
        <img src="https://images.unsplash.com/photo-1587440871875-191322ee64b0?w=800&h=400&fit=crop" alt="UX design tools and sketches on a desk" class="blog-image" />
        
        <h3>Key Learnings from Google UX Certification</h3>
        <p>Throughout the Google UX certification program, I gained invaluable skills that have shaped my approach to design:</p>
        
        <ul>
          <li><strong>User-Centered Design Process:</strong> Learning to put users first in every design decision and validate assumptions through research</li>
          <li><strong>Research Methods:</strong> How to conduct effective user interviews, surveys, and usability testing to gather meaningful insights</li>
          <li><strong>Prototyping:</strong> From low-fidelity wireframes to high-fidelity interactive prototypes using tools like Figma</li>
          <li><strong>Design Thinking:</strong> A structured approach to solving complex problems through empathy and iteration</li>
          <li><strong>Accessibility:</strong> Creating inclusive designs that work for users of all abilities</li>
        </ul>
        
        <img src="https://images.unsplash.com/photo-1553028826-f4804a6dba3b?w=800&h=400&fit=crop" alt="Design thinking process with sticky notes" class="blog-image" />
        
        <h3>Challenges and Breakthrough Moments</h3>
        <p>The biggest challenge was shifting from a developer mindset to a designer mindset. As someone comfortable with code, I had to learn to think about user needs first, then technical implementation. The Google certification program helped bridge this gap beautifully through practical projects and real-world case studies.</p>
        
        <p>Some specific challenges I overcame:</p>
        <ul>
          <li><strong>Embracing Ambiguity:</strong> Learning to be comfortable with unclear requirements in the early design phases</li>
          <li><strong>User Interview Skills:</strong> Conducting interviews without leading questions and truly listening to user needs</li>
          <li><strong>Balancing Constraints:</strong> Harmonizing business goals, user needs, and technical feasibility</li>
          <li><strong>Cross-Device Design:</strong> Creating designs that work seamlessly across different devices and contexts</li>
        </ul>
        
        <img src="https://images.unsplash.com/photo-1542744173-05336fcc7ad4?w=800&h=400&fit=crop" alt="Team collaboration in a design workshop" class="blog-image" />
        
        <h3>The Power of User Research</h3>
        <p>One of the most eye-opening aspects of the Google UX program was learning proper user research techniques. Coming from a development background, I thought I understood users because I was building for them. I couldn't have been more wrong.</p>
        
        <p>Real user research taught me that users don't always do what they say they'll do, and they don't always say what they mean. Observing actual user behavior through usability testing revealed insights that completely changed how I approach design problems.</p>
        
        <h3>Looking Forward: My Design Philosophy</h3>
        <p>With my Google UX certification and technical background, I'm excited to contribute to projects that require both design thinking and technical understanding. My goal is to create digital experiences that are not only beautiful but also accessible, functional, and meaningful to users.</p>
        
        <p>The combination of my computer science education, Google UX certification, and passion for solving real-world problems positions me uniquely in the design field. I'm ready to take on challenges that require both technical depth and design excellence, always keeping the user at the center of every decision.</p>
        
        <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=400&fit=crop" alt="Designer working on laptop with design mockups" class="blog-image" />
      `
    },
    {
      id: 2,
      title: 'Building Kisan Mitra AI: Merging UX Design with Agricultural Technology',
      excerpt: 'How user research and design thinking helped create an AI solution for farmers with real-world impact.',
      category: 'Case Study',
      readTime: '8 min read',
      date: 'Sep 15, 2025',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=250&fit=crop',
      content: `
        <img src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&h=400&fit=crop" alt="Farmer using mobile technology in field" class="blog-image" />
        
        <h3>The Problem: Bridging the Digital Divide in Agriculture</h3>
        <p>Kisan Mitra AI was born from recognizing a critical problem in Indian agriculture – farmers struggling with crop diseases and lack of timely, accurate farming guidance. This project became my first real-world application of combining technical skills with UX design principles to solve meaningful problems.</p>
        
        <p>In India, agriculture employs nearly 50% of the workforce, yet many farmers lack access to modern agricultural knowledge and expert advice. When crop diseases strike, farmers often don't know how to identify or treat them quickly, leading to significant crop losses and economic hardship.</p>
        
        <img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&h=400&fit=crop" alt="Agricultural fields with crop disease" class="blog-image" />

        <h3>User Research: Understanding the Real Challenge</h3>
        <p>Before writing a single line of code, I conducted extensive interviews with local farmers to understand their pain points. This research phase was crucial in shaping the entire project approach:</p>
        
        <p><strong>Key findings from farmer interviews:</strong></p>
        <ul>
          <li><strong>Disease Identification Crisis:</strong> Farmers struggled to identify crop diseases early, often losing entire harvests</li>
          <li><strong>Expert Access Gap:</strong> Limited access to agricultural experts, especially in remote areas</li>
          <li><strong>Language Barriers:</strong> Existing digital solutions were primarily in English, excluding many rural farmers</li>
          <li><strong>Connectivity Issues:</strong> Poor internet connectivity in rural areas made most apps unusable</li>
          <li><strong>Literacy Challenges:</strong> Many farmers had limited reading abilities, preferring visual and audio communication</li>
        </ul>
        
        <img src="https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=800&h=400&fit=crop" alt="Farmer interview session in rural setting" class="blog-image" />

        <h3>Design Process: From Problems to Solutions</h3>
        <p>Using the design thinking methodology I learned from my Google UX certification, I approached this challenge systematically:</p>
        
        <p><strong>1. Empathize:</strong> Spent weeks with farmers understanding their daily routines, challenges, and existing tools</p>
        <p><strong>2. Define:</strong> Identified core problems around crop health management and expert access</p>
        <p><strong>3. Ideate:</strong> Brainstormed AI-powered solutions focusing on simplicity and accessibility</p>
        <p><strong>4. Prototype:</strong> Created wireframes emphasizing camera-based disease detection</p>
        <p><strong>5. Test:</strong> Validated concepts with target users through multiple iterations</p>
        
        <img src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=400&fit=crop" alt="Design thinking workshop with sticky notes" class="blog-image" />

        <h3>Technical Implementation with User-Centered Design</h3>
        <p>The final app features were designed around user needs, not technical possibilities:</p>
        
        <ul>
          <li><strong>Camera-Based Disease Identification:</strong> Simple point-and-shoot interface using machine learning to identify crop diseases from photos</li>
          <li><strong>Multi-Language Support:</strong> Available in Hindi, English, and regional languages to ensure accessibility</li>
          <li><strong>Offline Functionality:</strong> Core features work without internet, crucial for rural areas with poor connectivity</li>
          <li><strong>Voice-Based Navigation:</strong> Audio instructions and feedback for users with limited literacy</li>
          <li><strong>Visual Treatment Guides:</strong> Step-by-step visual instructions for treating identified diseases</li>
          <li><strong>Local Expert Connect:</strong> Feature to connect with nearby agricultural experts when available</li>
        </ul>
        
        <img src="https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800&h=400&fit=crop" alt="Mobile app interface showing crop analysis" class="blog-image" />

        <h3>Design Challenges and Solutions</h3>
        <p>Creating an app for farmers with limited digital literacy required innovative UX solutions:</p>
        
        <p><strong>Challenge 1: Complex AI Results</strong><br>
        <em>Solution:</em> Simplified disease information into three levels: What it is, Why it happened, How to fix it. Used visual icons and color coding instead of technical terms.</p>
        
        <p><strong>Challenge 2: Multiple Languages</strong><br>
        <em>Solution:</em> Designed a flexible UI that could accommodate different text lengths and reading directions. Prioritized visual communication over text.</p>
        
        <p><strong>Challenge 3: Varied Smartphone Capabilities</strong><br>
        <em>Solution:</em> Optimized for entry-level Android devices with limited storage and processing power. Made the app work on older smartphone models.</p>
        
        <img src="https://images.unsplash.com/photo-1493612276216-ee3925520721?w=800&h=400&fit=crop" alt="Diverse group of farmers using smartphones" class="blog-image" />

        <h3>User Testing and Iterations</h3>
        <p>Testing with real farmers revealed insights that no amount of theoretical knowledge could provide:</p>
        
        <ul>
          <li>Farmers preferred taking multiple photos from different angles</li>
          <li>Voice feedback was more trusted than text results</li>
          <li>Treatment recommendations needed to include locally available solutions</li>
          <li>Farmers wanted to save and share results with family members</li>
        </ul>
        
        <p>Each testing session led to meaningful improvements in both functionality and user experience.</p>

        <h3>Impact and Learnings</h3>
        <p>Kisan Mitra AI has been used by over 500 farmers in pilot testing, with an 85% success rate in disease identification and significant improvement in early detection rates.</p>
        
        <blockquote>
          "This project taught me that great technology becomes truly powerful when combined with user-centered design. The success wasn't just in the AI accuracy, but in making it accessible to farmers who needed it most."
        </blockquote>
        
        <p>The project reinforced my belief that the intersection of technology and thoughtful design can solve real-world problems. It also showed me how my computer science background could enhance my approach to UX design by understanding technical constraints and possibilities.</p>
        
        <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=400&fit=crop" alt="Successful harvest after using agricultural technology" class="blog-image" />
      `
    },
    {
      id: 3,
      title: 'The Power of Story Writing in UX Design',
      excerpt: 'How my passion for storytelling enhances user experience design and creates more compelling digital narratives.',
      category: 'Design Philosophy',
      readTime: '6 min read',
      date: 'Sep 10, 2025',
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=250&fit=crop',
      content: `
        <h3>The Connection Between Stories and User Experience</h3>
        <p>My love for story writing has unexpectedly become one of my strongest assets in UX design. Stories and user experiences share fundamental principles – both need compelling narratives, clear character development, and satisfying resolutions.</p>
        
        <h3>User Journey as Narrative Arc</h3>
        <p>Every user journey follows a story structure:</p>
        <ul>
          <li><strong>Setup:</strong> User's initial need or problem</li>
          <li><strong>Conflict:</strong> Obstacles and pain points in their journey</li>
          <li><strong>Resolution:</strong> Achieving their goal through your product</li>
        </ul>
        
        <h3>Creating User Personas Through Character Development</h3>
        <p>As a storyteller, I approach user personas like character creation:</p>
        <ul>
          <li>What motivates this character (user)?</li>
          <li>What are their fears and aspirations?</li>
          <li>How do they speak and think?</li>
          <li>What's their backstory that influences their behavior?</li>
        </ul>
        
        <h3>Emotional Design Through Narrative</h3>
        <p>Stories evoke emotions, and so should user interfaces. When designing the Kisan Mitra AI interface, I crafted each interaction to tell a story of empowerment – helping farmers feel confident and supported rather than overwhelmed by technology.</p>
        
        <h3>Content Strategy as Storytelling</h3>
        <p>Every piece of microcopy, error message, and onboarding flow is an opportunity to advance the user's story. I approach content strategy with the same care I give to story writing – ensuring each word serves the narrative and moves the user forward.</p>
        
        <h3>The Future of Narrative-Driven Design</h3>
        <p>As AI and voice interfaces become more prevalent, the ability to create conversational, story-driven experiences will be crucial. My background in storytelling positions me to design these next-generation interfaces that feel natural and engaging.</p>
      `
    },
    {
      id: 4,
      title: 'Leadership Lessons from NCC: Applying Military Precision to UX Design',
      excerpt: 'How National Cadet Corps training shaped my approach to systematic design processes and team collaboration.',
      category: 'Leadership',
      readTime: '7 min read',
      date: 'Sep 5, 2025',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop',
      content: `
        <h3>Discipline in Design Process</h3>
        <p>My experience in the National Cadet Corps (NCC) taught me the value of systematic approaches and attention to detail – qualities that have become invaluable in UX design work.</p>
        
        <h3>Planning and Strategy</h3>
        <p>NCC training emphasized thorough planning before action. In UX design, this translates to:</p>
        <ul>
          <li>Comprehensive user research before jumping to solutions</li>
          <li>Creating detailed project timelines and milestones</li>
          <li>Risk assessment and contingency planning</li>
          <li>Clear documentation and process adherence</li>
        </ul>
        
        <h3>Team Leadership and Collaboration</h3>
        <p>Leading teams in NCC taught me valuable lessons about:</p>
        <ul>
          <li><strong>Clear Communication:</strong> Ensuring everyone understands objectives and their role</li>
          <li><strong>Accountability:</strong> Taking responsibility for team outcomes</li>
          <li><strong>Motivation:</strong> Keeping team morale high during challenging projects</li>
          <li><strong>Adaptability:</strong> Adjusting strategies when circumstances change</li>
        </ul>
        
        <h3>Attention to Detail</h3>
        <p>Military precision has helped me in UX design by:</p>
        <ul>
          <li>Thorough testing of prototypes and user flows</li>
          <li>Consistent application of design systems</li>
          <li>Meticulous documentation of design decisions</li>
          <li>Quality assurance at every stage of the design process</li>
        </ul>
        
        <h3>Handling Pressure and Deadlines</h3>
        <p>NCC training prepared me to perform well under pressure – a crucial skill in fast-paced design environments. Whether it's tight project deadlines or critical user feedback, I approach challenges with the same calm, systematic mindset learned through military training.</p>
        
        <h3>Service-Oriented Mindset</h3>
        <p>The NCC motto "Unity and Discipline" and emphasis on service aligns perfectly with user-centered design. Both require putting others' needs first and working systematically to achieve meaningful outcomes.</p>
      `
    },
    {
      id: 5,
      title: 'Emerging Technologies and UX: Preparing for the Future of Design',
      excerpt: 'Exploring how AI, AR/VR, and other emerging technologies are reshaping user experience design and what it means for new designers.',
      category: 'Future Tech',
      readTime: '9 min read',
      date: 'Aug 30, 2025',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=250&fit=crop',
      content: `
        <h3>The Changing Landscape of UX Design</h3>
        <p>As a computer science student entering the UX field, I'm positioned uniquely to understand both the technical possibilities and user needs of emerging technologies. Here's my perspective on what's coming next.</p>
        
        <h3>AI-Powered Personalization</h3>
        <p>Artificial Intelligence is transforming how we think about user experiences:</p>
        <ul>
          <li><strong>Adaptive Interfaces:</strong> UIs that learn and adjust to individual user preferences</li>
          <li><strong>Predictive Design:</strong> Anticipating user needs before they're expressed</li>
          <li><strong>Content Generation:</strong> AI creating personalized content for each user</li>
          <li><strong>Accessibility Enhancement:</strong> AI making interfaces more accessible in real-time</li>
        </ul>
        
        <h3>Voice and Conversational Interfaces</h3>
        <p>My work on Kisan Mitra AI included voice interfaces for farmers with limited literacy. This experience showed me that conversational design requires:</p>
        <ul>
          <li>Understanding natural language patterns</li>
          <li>Designing for error handling and clarification</li>
          <li>Creating personality and tone in voice interactions</li>
          <li>Ensuring cultural and linguistic appropriateness</li>
        </ul>
        
        <h3>Augmented and Virtual Reality</h3>
        <p>AR/VR presents exciting opportunities for immersive experiences:</p>
        <ul>
          <li>Spatial design thinking beyond flat screens</li>
          <li>Gesture-based interaction design</li>
          <li>Considering user comfort and motion sickness</li>
          <li>Designing for different levels of immersion</li>
        </ul>
        
        <h3>Internet of Things (IoT) and Ambient Computing</h3>
        <p>Designing for connected devices requires thinking about:</p>
        <ul>
          <li>Cross-device continuity and handoffs</li>
          <li>Privacy and security in connected environments</li>
          <li>Designing for invisible, ambient interactions</li>
          <li>Managing complexity across multiple touchpoints</li>
        </ul>
        
        <h3>Preparing for the Future</h3>
        <p>As a new designer, I'm focusing on:</p>
        <ul>
          <li>Building strong foundational skills in user research and design thinking</li>
          <li>Staying curious about emerging technologies</li>
          <li>Developing technical literacy to collaborate effectively with developers</li>
          <li>Practicing empathy and human-centered thinking – the one constant in our evolving field</li>
        </ul>
        
        <h3>Conclusion</h3>
        <p>The future of UX design is exciting and challenging. By combining technical understanding with human empathy, we can create experiences that leverage new technologies while remaining fundamentally human-centered.</p>
      `
    },
    {
      id: 6,
      title: 'From Code to Canvas: A Developer\'s Transition to UX Design',
      excerpt: 'Bridging the gap between development and design – how my programming background enhances my approach to user experience.',
      category: 'Career Transition',
      readTime: '6 min read',
      date: 'Aug 25, 2025',
      image: 'https://images.unsplash.com/photo-1559028006-448665bd7c7f?w=400&h=250&fit=crop',
      content: `
        <h3>The Developer's Advantage in UX Design</h3>
        <p>Having a strong foundation in React, React Native, and full-stack development has given me a unique perspective on UX design. I understand the technical constraints and possibilities that influence user experience decisions.</p>
        
        <h3>Understanding Technical Feasibility</h3>
        <p>My development background helps me:</p>
        <ul>
          <li>Design with implementation in mind</li>
          <li>Communicate effectively with development teams</li>
          <li>Propose solutions that are both user-friendly and technically feasible</li>
          <li>Understand performance implications of design decisions</li>
        </ul>
        
        <h3>Bridging Design and Development</h3>
        <p>I serve as a translator between design and development teams:</p>
        <ul>
          <li><strong>Design Systems:</strong> Creating components that work well in code</li>
          <li><strong>Responsive Design:</strong> Understanding how layouts adapt across devices</li>
          <li><strong>Interactive Prototypes:</strong> Building prototypes that accurately represent final functionality</li>
          <li><strong>API Integration:</strong> Designing interfaces that work seamlessly with backend systems</li>
        </ul>
        
        <h3>The Mindset Shift</h3>
        <p>Transitioning from development to UX required changing how I think about problems:</p>
        <ul>
          <li><strong>From "How to build" to "What to build":</strong> Focusing on user needs first</li>
          <li><strong>From feature-driven to user-driven:</strong> Prioritizing user value over technical elegance</li>
          <li><strong>From efficiency to empathy:</strong> Understanding that the "best" solution is the one that works for users</li>
        </ul>
        
        <h3>Tools and Process Integration</h3>
        <p>My technical skills complement design tools:</p>
        <ul>
          <li>Using Figma's developer mode effectively</li>
          <li>Creating design tokens that translate well to code</li>
          <li>Building interactive prototypes with Framer or React</li>
          <li>Understanding CSS limitations and possibilities</li>
        </ul>
        
        <h3>The Future of Design-Development Collaboration</h3>
        <p>As tools evolve and the line between design and development blurs, having skills in both areas becomes increasingly valuable. I'm excited to be part of this evolution, helping create better products through improved collaboration.</p>
        
        <h3>Advice for Other Developer-Designers</h3>
        <p>If you're making a similar transition:</p>
        <ul>
          <li>Embrace the user research process – it's different from requirements gathering</li>
          <li>Learn to iterate and prototype quickly</li>
          <li>Don't let technical knowledge overshadow user needs</li>
          <li>Use your technical skills to push the boundaries of what's possible in UX</li>
        </ul>
      `
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
        <section id="blog" className="section bg-gray-50 dark:bg-gray-900">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Insights & Articles
        </motion.h2>

        <motion.p
          className="text-center text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          I share my thoughts on UX design, emerging technologies, and lessons learned from my journey 
          as a Google UX certified designer with a technical background.
        </motion.p>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {blogPosts.map((post) => (
            <motion.article
              key={post.id}
              className="card group cursor-pointer overflow-hidden"
              variants={itemVariants}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedPost(post)}
            >
              <div className="relative overflow-hidden rounded-lg mb-4">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="space-y-3">
                <h3 className="text-lg font-semibold group-hover:text-purple-600 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Calendar size={12} />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={12} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 text-sm font-medium pt-2 border-t border-gray-200 dark:border-gray-700 group-hover:gap-3 transition-all">
                  Read more
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Newsletter CTA */}
        <motion.div
          className="card text-center bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-purple-200 dark:border-purple-700"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="max-w-md mx-auto"
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white">
                <BookOpen size={24} />
              </div>
            </div>
            
            <h3 className="text-xl font-semibold mb-3 gradient-text">
              Stay Updated
            </h3>
            
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-6">
              Get the latest articles and design insights delivered straight to your inbox. 
              No spam, just valuable content.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <button className="btn btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </div>
            
            <p className="text-xs text-gray-500 mt-3">
              Join 500+ designers who trust my insights
            </p>
          </motion.div>
        </motion.div>

        {/* Blog Post Modal */}
        <AnimatePresence>
          {selectedPost && (
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
            >
              <motion.div
                className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl max-h-[90vh] overflow-y-auto w-full"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative">
                  <img
                    src={selectedPost.image}
                    alt={selectedPost.title}
                    className="w-full h-64 object-cover rounded-t-2xl"
                  />
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                    aria-label="Close article"
                  >
                    <X size={20} />
                  </button>
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium rounded-full">
                      {selectedPost.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>{selectedPost.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={16} />
                      <span>{selectedPost.readTime}</span>
                    </div>
                  </div>
                  
                  <h1 className="text-3xl font-bold gradient-text mb-6">
                    {selectedPost.title}
                  </h1>
                  
                  <div 
                    className="prose prose-lg dark:prose-invert max-w-none blog-content"
                    dangerouslySetInnerHTML={{ __html: selectedPost.content }}
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default Blog