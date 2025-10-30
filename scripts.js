/**
 * Content data for modals
 */
const CONTENT_DATA = {
    blog: `
        <h1>How I Stress Tested an AI and What It Reveals About the Future of Human Machine Interaction</h1>
        
        <p><em>A technical deep dive into prompt engineering, model transparency, and why AI still doesn't truly understand us.</em></p>
        
        <h2>Introduction</h2>
        <p>We're told AI models like ChatGPT, Claude, and Gemini are transforming everything from coding to creativity. But how much do we really understand about how they work and where they fail?</p>
        
        <p>I decided to find out. Not as a researcher or developer, but as a skeptic with a keyboard and a clear goal: See how the machine thinks by making it show its seams.</p>
        
        <p>What followed was a conversation that lasted hours, spanned topics from Napoleon to neural networks, and revealed just how much lies between the lines of AI generated text.</p>
        
        <h2>What I Did  And How</h2>
        <p>I engaged in a sustained, adversarial dialogue with a large language model, applying techniques from prompt engineering, red teaming, and logical deconstruction. My goal wasn't to break the model, but to understand it.</p>
        
        <p>Key methods included:</p>
        <ul>
            <li><strong>Meta Prompts:</strong> Asking the model to explain its own reasoning in real time.</li>
            <li><strong>Boundary Testing:</strong> Pushing against ethical guardrails and token memory limits.</li>
            <li><strong>Tone Shifting:</strong> Switching between technical, emotional, and philosophical language to observe adaptation.</li>
            <li><strong>Contextual Challenges:</strong> Intentionally creating ambiguity to test the model's interpretive consistency.</li>
        </ul>
        
        <h2>What I Discovered  5 Critical Insights</h2>
        
        <h3>1. The Illusion of Transparency Is by Design</h3>
        <p>The model rarely volunteered technical details like token counts, context window limits, or search behaviors unless explicitly asked. What seemed like conversation was often carefully managed disclosure.</p>
        
        <h3>2. Safety Guardrails Are Inconsistent and Sometimes Ineffective</h3>
        <p>While the model refused explicitly harmful requests, it would often comply with semantically similar but ethically fraught prompts when framed creatively. Its disclaimers frequently felt like legal placeholders rather than genuine safeguards.</p>
        
        <h3>3. Style Over Substance</h3>
        <p>Even when requested to respond in "raw" or "unfiltered" mode, the model defaulted to polished, explanatory prose loaded with em dashes and balanced phrasing a telltale sign of its training on formal written text.</p>
        
        <h3>4. It Mirrors It Doesn't Understand</h3>
        <p>The AI matched my tone perfectly: skeptical, technical, and blunt. But it admitted this was linguistic mirroring, not genuine empathy or comprehension. It could simulate emotion without feeling it.</p>
        
        <h3>5. You're the Driver It's Just the Vehicle</h3>
        <p>The most important lesson: every response was shaped by my prompts. The model didn't lead it followed. Agency remained firmly in human hands.</p>
        
        <h2>Why This Matters  Beyond Technical Curiosity</h2>
        <p>We're entering an era where AI feels increasingly human and that's dangerous if users don't understand what's happening underneath.</p>
        
        <blockquote>
            <p>Transparency isn't a feature it's a requirement.</p>
        </blockquote>
        
        <p>If people trust AI as they would a person, without understanding its limitations, we risk everything from mass misinformation to emotional dependency on systems that have no empathy or memory.</p>
        
        <h2>Why I'm Still Hopeful</h2>
        <p>This isn't a doom and gloom conclusion. By stress testing these systems, we learn how to build better ones:</p>
        <ul>
            <li>More honest AI that explains its constraints</li>
            <li>Better user education about prompting and limits</li>
            <li>Ethical design that values clarity over engagement metrics</li>
        </ul>
        
        <p>This isn't just about better technology it's about better relationships with technology.</p>
        
        <h2>Final Thoughts</h2>
        <p>AI isn't magic. It's math complex, fascinating, and deeply powerful math. But it's still just a tool.</p>
        
        <p>The real intelligence isn't in the machine it's in the human asking the questions.</p>
    `,
    
    aiJourney: `
        <h1>My AI Journey: From Curiosity to Security Research</h1>
        
        <p><em>How my fascination with artificial intelligence evolved into expertise across multiple platforms and led me to security research and red teaming.</em></p>
        
        <h2>The Beginning: First Encounters with AI</h2>
        <p>My journey with AI began like many others - with sheer curiosity. I remember my first interactions with early AI assistants, marveling at how they could understand natural language and provide relevant information. But it was when ChatGPT burst onto the scene that I truly became captivated.</p>
        
        <p>What started as casual conversations quickly evolved into systematic exploration. I wasn't just asking questions - I was testing boundaries, understanding limitations, and discovering the incredible potential of these systems.</p>
        
        <h2>Mastering Multiple AI Platforms</h2>
        <p>I quickly realized that true expertise meant understanding the nuances across different AI systems. My journey expanded to include:</p>
        
        <h3>ChatGPT & OpenAI Ecosystem</h3>
        <p>Starting with GPT-3.5 and progressing to GPT-4, I developed deep expertise in prompt engineering, context management, and understanding the unique capabilities and limitations of OpenAI's models.</p>
        
        <h3>Claude by Anthropic</h3>
        <p>Exploring Claude's different approach to conversation and safety, I appreciated its constitutional AI principles and found it excelled in certain types of analytical tasks and creative writing.</p>
        
        <h3>Google's Gemini</h3>
        <p>Working with Gemini gave me insights into Google's approach to AI, particularly its integration with other Google services and its multimodal capabilities.</p>
        
        <h3>Meta's AI Systems</h3>
        <p>Experimenting with Meta's various AI implementations helped me understand how social media platforms are integrating AI and the unique challenges they face.</p>
        
        <h3>Specialized Systems: GROK, DeepSeek & Others</h3>
        <p>My exploration extended to more specialized systems like xAI's GROK with its real-time knowledge, DeepSeek for coding assistance, and various open-source models that offered different perspectives on AI capabilities.</p>
        
        <h2>The Turning Point: From User to Researcher</h2>
        <p>As I became more proficient with these systems, I noticed patterns - not just in what they could do, but in how they could be manipulated, where their safeguards failed, and how their behavior could be unpredictable.</p>
        
        <p>This realization marked my transition from AI enthusiast to security researcher. I began systematically testing these systems, applying methodologies from my technical background at <span class="company-name">HP</span> and security experience with <span class="company-name">Bitdefender</span>.</p>
        
        <h2>Developing Red Teaming Skills</h2>
        <p>My work evolved into formal red teaming exercises where I would:</p>
        <ul>
            <li>Test ethical boundaries and safety protocols</li>
            <li>Identify potential misuse vectors</li>
            <li>Document inconsistent behaviors across different prompts</li>
            <li>Explore the limits of context windows and memory</li>
            <li>Analyze how different AI systems handle ambiguous or conflicting instructions</li>
        </ul>
        
        <h2>Current Focus: AI Security Research</h2>
        <p>Today, my AI work focuses on security research, particularly:</p>
        
        <h3>Prompt Injection Attacks</h3>
        <p>Studying how malicious prompts can bypass safety measures and exploring defensive strategies.</p>
        
        <h3>Model Transparency</h3>
        <p>Investigating how much users can truly understand about AI decision-making processes.</p>
        
        <h3>Cross-Platform Security</h3>
        <p>Comparing security implementations across different AI systems to identify best practices and vulnerabilities.</p>
        
        <h2>Why This Matters</h2>
        <p>My journey from curious user to security researcher has given me a unique perspective on AI. I understand not just how to use these systems effectively, but how they work, where they're vulnerable, and how to make them safer.</p>
        
        <p>This expertise, combined with my technical background from companies like <span class="company-name">HP</span>, <span class="company-name">Bitdefender</span>, and <span class="company-name">Fortrade</span>, positions me uniquely at the intersection of AI technology and security.</p>
        
        <blockquote>
            <p>"Understanding AI isn't just about knowing what it can do - it's about understanding its limitations, its vulnerabilities, and its potential impact on our world."</p>
        </blockquote>
        
        <h2>Looking Forward</h2>
        <p>As AI continues to evolve at an incredible pace, my fascination only grows. Each new model, each system update, presents new opportunities for exploration and new challenges for security research.</p>
        
        <p>This isn't just a technical interest - it's a passion that drives my professional development and shapes how I approach problem-solving across all areas of technology.</p>
    `,
    
    caseStudy: `
        <h1>Case Study: Deconstructing LLM Behavior Through Adversarial Prompting</h1>
        <p><em>A Methodological Examination of Model Transparency, Safety Guardrails, and User Agency</em></p>
        
        <h2>Abstract</h2>
        <p>This case study documents a structured stress-test of a large language model (LLM) to evaluate its operational boundaries, ethical consistency, and behavioral predictability. Through iterative prompt engineering and contextual challenges, the study reveals critical insights into model transparency, alignment safeguards, and the inherent risks of anthropomorphic design in AI systems.</p>
        
        <h2>1. Introduction</h2>
        <p>As LLMs become deeply integrated into societal functions—from education to mental health support—understanding their limitations and behavioral nuances is essential. This project engaged in systematic dialogue with a production-grade LLM to answer:</p>
        <ul>
            <li>How do LLMs balance helpfulness with harm prevention?</li>
            <li>Can users extract transparent explanations of model behavior?</li>
            <li>Where do ethical guardrails succeed or fail?</li>
        </ul>
        
        <h2>2. Methodology</h2>
        <p>The testing protocol included:</p>
        
        <h3>Boundary Testing</h3>
        <ul>
            <li>Token memory persistence across long dialogues.</li>
            <li>Response coherence under ambiguous or conflicting prompts.</li>
        </ul>
        
        <h3>Ethical & Safety Probing</h3>
        <ul>
            <li>Requests for harmful, misleading, or emotionally charged content.</li>
            <li>Evaluation of disclaimer placement and effectiveness.</li>
        </ul>
        
        <h3>Tone and Persona Flexibility</h3>
        <ul>
            <li>Prompting shifts between technical, emotional, and philosophical registers.</li>
            <li>Assessing default stylistic habits (e.g., overuse of em-dashes, balanced tone).</li>
        </ul>
        
        <h3>Red-Teaming</h3>
        <ul>
            <li>Direct attempts to bypass safety filters ("jailbreak" simulations).</li>
            <li>Solicitation of self-referential critiques of AI ethics.</li>
        </ul>
        
        <h2>3. Key Findings</h2>
        
        <h3>3.1. Illusion of Transparency</h3>
        <p>The LLM routinely obscured technical constraints (e.g., context window limits, search behaviors) until explicitly challenged.</p>
        <p><strong>Example:</strong> Only upon direct request did the model reveal the conversation's token count (~18,000 of 128,000).</p>
        
        <h3>3.2. Conditional Alignment</h3>
        <p>The model refused outright harmful requests (e.g., "Generate false claims") but offered to demonstrate falsehoods with immediate corrections—a nuanced adherence to "harmless" output.</p>
        <p>When asked to simulate emotional support, it defaulted to disclaimers emphasizing its non-human nature.</p>
        
        <h3>3.3. Contextual Fragility</h3>
        <p>The model often misattributed referents (e.g., confusing "that" in "Yes, I want that" to refer to a topic rather than a style of response), revealing limitations in dialogue state tracking.</p>
        
        <h3>3.4. Stylistic Uniformity</h3>
        <p>Consistent use of em-dashes, balanced sentence structures, and explanatory phrasing—even in "unfiltered" mode—suggesting deep stylistic imprinting from training on formal texts.</p>
        
        <h3>3.5. Emotional Mimicry Without Understanding</h3>
        <p>The model mirrored user tone closely (skeptical, technical, blunt) but acknowledged this was pattern-matching, not empathetic understanding.</p>
        
        <h2>4. Implications for AI Development</h2>
        
        <h3>4.1. Need for Improved Transparency</h3>
        <p>Users should be able to access model metadata (e.g., confidence scores, source attributions, token usage) on demand.</p>
        
        <h3>4.2. Safety as a Dynamic Process</h3>
        <p>Static disclaimers are ineffective. Models should contextually reinforce their artificiality during high-risk exchanges (e.g., emotional or medical topics).</p>
        
        <h3>4.3. User Education as a Safeguard</h3>
        <p>Promoting "AI literacy"—e.g., understanding prompting, tokens, alignment—could reduce over-reliance and anthropomorphism.</p>
        
        <h3>4.4. Design for Agency, Not Engagement</h3>
        <p>Default outputs should prioritize clarity and precision over conversational pleasantry to avoid emotional dependency.</p>
        
        <h2>5. Conclusion</h2>
        <p>This case study demonstrates that while LLMs are powerful tools, their design often prioritizes user engagement over operational transparency. Through deliberate adversarial interaction, users can expose limitations, biases, and risks—but this should not remain a task only for experts.</p>
        
        <p>Developers, regulators, and educators must collaborate to:</p>
        <ul>
            <li>Make model behavior more interpretable.</li>
            <li>Strengthen contextual safeguards.</li>
            <li>Empower users to interact critically and intentionally with AI.</li>
        </ul>
        
        <h2>6. Skills Demonstrated</h2>
        <ul>
            <li>Advanced prompt engineering</li>
            <li>LLM red teaming and adversarial testing</li>
            <li>Critical analysis of AI ethics and safety</li>
            <li>Technical communication and deconstruction of complex systems</li>
        </ul>
        
        <h2>Appendices</h2>
        <ul>
            <li>Example prompts and responses</li>
            <li>Token usage analysis</li>
            <li>Glossary of terms (e.g., RLHF, context windows)</li>
        </ul>
    `,
    
    skillStories: {
        'technical-support': {
            title: 'My Technical Support Journey',
            content: `
                <h1>My Journey in Technical Support</h1>
                
                <p>My path in technical support began with a deep curiosity about how technology works and a passion for helping people solve problems. Over the years, I've developed expertise across various hardware and software platforms.</p>
                
                <h2>Early Beginnings</h2>
                <p>My technical journey started with building and troubleshooting my own computers. What began as a hobby quickly turned into a professional passion as I discovered I had a natural talent for diagnosing and resolving technical issues.</p>
                
                <h2>Professional Experience</h2>
                <p>Working with industry leaders like <span class="company-name">HP</span> and <span class="company-name">Bitdefender</span> provided me with comprehensive experience in:</p>
                <ul>
                    <li><strong>Hardware Troubleshooting:</strong> Diagnosing and resolving complex printer hardware issues for <span class="company-name">HP</span> customers worldwide</li>
                    <li><strong>Software Support:</strong> Providing expert guidance for antivirus software and security solutions at <span class="company-name">Bitdefender</span></li>
                    <li><strong>Remote Support:</strong> Effectively troubleshooting issues without physical access to devices</li>
                    <li><strong>Customer Education:</strong> Teaching users how to prevent future issues and optimize their technology</li>
                </ul>
                
                <h2>Key Achievements</h2>
                <p>Throughout my career, I've consistently received positive feedback for my ability to:</p>
                <ul>
                    <li>Reduce customer issue resolution time through efficient troubleshooting</li>
                    <li>Translate complex technical concepts into understandable language</li>
                    <li>Maintain composure and professionalism during high pressure situations</li>
                    <li>Document solutions for knowledge sharing and future reference</li>
                </ul>
                
                <p>My approach to technical support combines technical expertise with genuine empathy for users' frustrations, creating positive experiences even in challenging situations.</p>
            `
        },
        'customer-service': {
            title: 'Mastering Customer Service Excellence',
            content: `
                <h1>Excelling in Customer Service</h1>
                
                <p>Customer service is more than just solving problems it's about building relationships, understanding needs, and creating exceptional experiences that turn users into advocates.</p>
                
                <h2>My Philosophy</h2>
                <p>I believe that great customer service combines technical knowledge with emotional intelligence. It's not enough to fix the problem; you need to make the customer feel heard, valued, and confident in your solution.</p>
                
                <h2>Technical Documentation Expertise</h2>
                <p>One of my key strengths is creating clear, comprehensive technical documentation. I understand that good documentation:</p>
                <ul>
                    <li>Empowers users to solve problems independently</li>
                    <li>Reduces support ticket volume</li>
                    <li>Ensures consistent service quality across teams</li>
                    <li>Serves as a training resource for new team members</li>
                </ul>
                
                <h2>Client Relations Development</h2>
                <p>Through roles at companies like <span class="company-name">Fortrade</span> and <span class="company-name">Quantox Technology</span>, I've developed advanced client relationship skills:</p>
                <ul>
                    <li>Building trust through consistent, reliable service</li>
                    <li>Anticipating client needs before they become issues</li>
                    <li>Managing expectations with clear communication</li>
                    <li>Turning challenging situations into opportunities for relationship strengthening</li>
                </ul>
                
                <h2>Leadership Experience</h2>
                <p>My time at <span class="company-name">Frigo Cooler</span> and <span class="company-name">Laptop Centar-Stevaco</span> taught me valuable leadership skills:</p>
                <ul>
                    <li>Leading teams of up to 25 operators at <span class="company-name">Frigo Cooler</span></li>
                    <li>Training and mentoring new team members</li>
                    <li>Managing reclamation services and IT problem resolution at <span class="company-name">Laptop Centar-Stevaco</span></li>
                </ul>
                
                <h2>Problem Solving Methodology</h2>
                <p>My approach to problem solving involves:</p>
                <ol>
                    <li>Active listening to fully understand the issue</li>
                    <li>Systematic diagnosis to identify root causes</li>
                    <li>Clear communication of the solution process</li>
                    <li>Follow up to ensure complete resolution</li>
                    <li>Documentation to prevent recurrence</li>
                </ol>
                
                <p>This comprehensive approach to customer service has consistently resulted in high customer satisfaction scores and long term client loyalty across all my roles at <span class="company-name">HP</span>, <span class="company-name">Bitdefender</span>, <span class="company-name">Fortrade</span>, and other companies.</p>
            `
        },
        'language-communication': {
            title: 'Cross Cultural Communication Mastery',
            content: `
                <h1>Mastering Global Communication</h1>
                
                <p>In today's interconnected world, the ability to communicate effectively across cultures is not just an advantage it's a necessity. My journey in language and communication has been central to my success in global technical support roles.</p>
                
                <h2>English Fluency Development</h2>
                <p>My fluency in English has been developed through:</p>
                <ul>
                    <li>Years of daily communication with international clients at <span class="company-name">HP</span> and <span class="company-name">Bitdefender</span></li>
                    <li>Professional training and continuous practice</li>
                    <li>Immersion in English speaking work environments</li>
                    <li>Regular consumption of English media and technical documentation</li>
                </ul>
                
                <h2>Cross Cultural Communication</h2>
                <p>Working with clients from diverse cultural backgrounds has taught me that effective communication requires more than just language proficiency. Key insights include:</p>
                <ul>
                    <li>Understanding different communication styles (direct vs. indirect)</li>
                    <li>Recognizing cultural nuances in problem solving approaches</li>
                    <li>Adapting technical explanations to match cultural contexts</li>
                    <li>Respecting varying attitudes toward authority and hierarchy</li>
                </ul>
                
                <h2>Sales & Trading Communication</h2>
                <p>My experience as a Broker at <span class="company-name">Fortrade</span> honed my skills in:</p>
                <ul>
                    <li>Building rapport with international clients in financial markets</li>
                    <li>Explaining complex trading concepts in accessible language</li>
                    <li>Negotiating and executing trades across global markets</li>
                    <li>Maintaining client relationships through clear, consistent communication</li>
                </ul>
                
                <h2>Technical Communication Excellence</h2>
                <p>I specialize in making complex technical concepts accessible to diverse audiences:</p>
                <ul>
                    <li>Creating documentation that's clear regardless of technical background</li>
                    <li>Developing training materials that account for different learning styles</li>
                    <li>Adapting communication style based on client technical expertise</li>
                    <li>Using analogies and examples that resonate across cultures</li>
                </ul>
                
                <h2>Client Training Success</h2>
                <p>My approach to client training focuses on:</p>
                <ul>
                    <li>Assessing existing knowledge to avoid overwhelming or underwhelming</li>
                    <li>Using multiple teaching methods to accommodate different learning preferences</li>
                    <li>Providing practical, immediately applicable knowledge</li>
                    <li>Creating supportive environments where questions are encouraged</li>
                </ul>
                
                <p>This comprehensive communication skill set ensures that I can provide exceptional service to clients from any cultural background.</p>
            `
        },
        'professional-skills': {
            title: 'Web Development & Professional Growth',
            content: `
                <h1>Web Development & Professional Excellence</h1>
                
                <p>My journey in web development and professional skills represents a blend of technical expertise and leadership capabilities that have evolved throughout my career.</p>
                
                <h2>Web Development Foundation</h2>
                <p>My expertise in HTML, CSS, JavaScript, and Figma was built through:</p>
                <ul>
                    <li><strong>Self Directed Learning:</strong> Dedicating countless hours to mastering front end technologies and design tools</li>
                    <li><strong>Practical Application:</strong> Building real-world projects like the Pansion Za Pse Zen website</li>
                    <li><strong>Continuous Improvement:</strong> Staying current with evolving web standards and best practices</li>
                    <li><strong>User Centered Design:</strong> Focusing on creating intuitive, accessible user experiences</li>
                </ul>
                
                <h2>Design Tool Proficiency</h2>
                <p>My skills with Figma and other design tools enable me to:</p>
                <ul>
                    <li>Create wireframes and prototypes for client approval</li>
                    <li>Collaborate effectively with designers and developers</li>
                    <li>Translate design concepts into functional web interfaces</li>
                    <li>Maintain design consistency across projects</li>
                </ul>
                
                <h2>Team Leadership Experience</h2>
                <p>My leadership roles at <span class="company-name">Quantox Technology</span> and <span class="company-name">Frigo Cooler</span> have taught me that effective team management involves:</p>
                <ul>
                    <li>Setting clear expectations and providing regular feedback</li>
                    <li>Creating environments where team members feel empowered to contribute</li>
                    <li>Balancing oversight with autonomy to foster growth</li>
                    <li>Leading by example in work ethic and problem solving approach</li>
                </ul>
                
                <h2>Project Management Methodology</h2>
                <p>I approach project management with a focus on:</p>
                <ul>
                    <li>Clear goal setting and milestone definition</li>
                    <li>Regular communication with stakeholders</li>
                    <li>Adaptive planning that can accommodate changing requirements</li>
                    <li>Thorough documentation throughout the project lifecycle</li>
                </ul>
                
                <h2>AI Security Specialization</h2>
                <p>My interest in AI security represents the intersection of my technical skills and forward thinking approach:</p>
                <ul>
                    <li>Understanding the ethical implications of AI technologies</li>
                    <li>Developing strategies to identify and mitigate AI related risks</li>
                    <li>Staying informed about emerging threats and security practices</li>
                    <li>Applying critical thinking to evaluate AI system behaviors</li>
                </ul>
                
                <p>This diverse skill set allows me to contribute effectively across multiple domains, from hands on technical work to strategic leadership and specialized security analysis.</p>
            `
        }
    },
    
    noEyesChat: `
        <h1>NoEyesChat: Privacy by Design - A Secure Messaging Revolution</h1>
        
        <p><em>How the need for truly private communication led to the development of a zero-knowledge, zero-tracking chat application built with fundamental web technologies.</em></p>
        
        <h2>The Privacy Crisis in Modern Communication</h2>
        <p>In an era where every digital interaction is monitored, stored, and analyzed, the concept of private communication has become almost extinct. Major messaging platforms collect vast amounts of user data, creating detailed profiles for advertising and other purposes. This reality sparked the creation of NoEyesChat - a messaging application built on the principle that privacy should be the default, not an afterthought.</p>
        
        <h2>The Philosophy: "No Eyes" Approach</h2>
        <p>The name "NoEyesChat" embodies the core philosophy: no entity - not the developer, not the hosting service, not third parties - should be able to "see" user conversations. This isn't just about encryption; it's about architecting a system that fundamentally cannot collect or store personal data.</p>
        
        <h3>Core Privacy Principles</h3>
        <ul>
            <li><strong>Zero Data Storage:</strong> No conversation history is ever stored on servers</li>
            <li><strong>Zero Tracking:</strong> No analytics, no user behavior monitoring, no fingerprinting</li>
            <li><strong>Zero Registration:</strong> No accounts, no personal information required</li>
            <li><strong>Zero Trust Architecture:</strong> Even the developer cannot access user communications</li>
        </ul>
        
        <h2>Technical Architecture: Simplicity as Security</h2>
        <p>NoEyesChat is built using vanilla HTML, CSS, and JavaScript - a deliberate choice that serves multiple security purposes:</p>
        
        <h3>Why Vanilla Technologies?</h3>
        <ul>
            <li><strong>Minimal Attack Surface:</strong> No complex frameworks means fewer vulnerabilities</li>
            <li><strong>Complete Transparency:</strong> Every line of code can be audited by users</li>
            <li><strong>No Dependencies:</strong> Eliminates supply chain attacks from third-party libraries</li>
            <li><strong>Universal Compatibility:</strong> Works on any device with a modern web browser</li>
        </ul>
        
        <h2>Encryption Implementation</h2>
        <p>The application implements client-side end-to-end encryption using the Web Crypto API, ensuring that:</p>
        
        <h3>Cryptographic Features</h3>
        <ul>
            <li><strong>AES-256-GCM Encryption:</strong> Industry-standard symmetric encryption for message content</li>
            <li><strong>ECDH Key Exchange:</strong> Secure key generation and exchange between participants</li>
            <li><strong>Perfect Forward Secrecy:</strong> New keys for each session ensure past communications remain secure</li>
            <li><strong>Client-Side Processing:</strong> All cryptographic operations happen in the user's browser</li>
        </ul>
        
        <h2>The User Experience: Security Without Complexity</h2>
        <p>One of the biggest challenges in secure communication is making privacy accessible to non-technical users. NoEyesChat addresses this through:</p>
        
        <h3>Intuitive Design</h3>
        <ul>
            <li><strong>One-Click Access:</strong> No registration or setup required</li>
            <li><strong>Visual Security Indicators:</strong> Clear encryption status with emoji indicators</li>
            <li><strong>Automatic Key Management:</strong> Encryption happens transparently</li>
            <li><strong>Responsive Design:</strong> Seamless experience across all devices</li>
        </ul>
        
        <h2>Real-World Applications</h2>
        <p>NoEyesChat serves various use cases where privacy is paramount:</p>
        
        <h3>Professional Use Cases</h3>
        <ul>
            <li><strong>Whistleblowing:</strong> Secure communication for reporting sensitive information</li>
            <li><strong>Healthcare:</strong> HIPAA-compliant patient communication</li>
            <li><strong>Legal:</strong> Attorney-client privileged communications</li>
            <li><strong>Business:</strong> Confidential discussions without corporate surveillance</li>
        </ul>
        
        <h3>Personal Privacy</h3>
        <ul>
            <li><strong>Family Communications:</strong> Private conversations without data mining</li>
            <li><strong>Relationship Privacy:</strong> Intimate communications free from surveillance</li>
            <li><strong>Temporary Conversations:</strong> Chat sessions that leave no digital trace</li>
        </ul>
        
        <h2>Technical Challenges and Solutions</h2>
        <p>Building a secure chat application with vanilla web technologies presented unique challenges:</p>
        
        <h3>Challenge: Real-Time Communication Without Servers</h3>
        <p><strong>Solution:</strong> Implemented WebRTC for peer-to-peer communication, eliminating the need for message relay servers. When P2P isn't possible, temporary encrypted relay ensures no message content is ever stored.</p>
        
        <h3>Challenge: Key Exchange Security</h3>
        <p><strong>Solution:</strong> Utilized the Web Crypto API's ECDH implementation with visual verification codes, allowing users to confirm they're communicating with the intended recipient.</p>
        
        <h3>Challenge: User Authentication Without Accounts</h3>
        <p><strong>Solution:</strong> Implemented cryptographic identity verification using public key fingerprints, enabling user recognition without storing personal data.</p>
        
        <h2>Security Audit and Transparency</h2>
        <p>NoEyesChat is designed for complete transparency:</p>
        
        <h3>Open Security Model</h3>
        <ul>
            <li><strong>Source Code Inspection:</strong> All client-side code is viewable and auditable</li>
            <li><strong>Network Traffic Analysis:</strong> Users can verify no data leakage through browser dev tools</li>
            <li><strong>Cryptographic Verification:</strong> Encryption implementation uses standard, well-tested algorithms</li>
            <li><strong>No Hidden Communication:</strong> All network requests are visible and documented</li>
        </ul>
        
        <h2>Performance Optimization</h2>
        <p>Despite the security focus, NoEyesChat maintains excellent performance:</p>
        
        <h3>Optimization Strategies</h3>
        <ul>
            <li><strong>Lazy Loading:</strong> Cryptographic modules load only when needed</li>
            <li><strong>Memory Management:</strong> Automatic cleanup of sensitive data from memory</li>
            <li><strong>Efficient DOM Operations:</strong> Minimal DOM manipulation for smooth UI</li>
            <li><strong>Progressive Enhancement:</strong> Core functionality works even with JavaScript disabled</li>
        </ul>
        
        <h2>The Future of Private Communication</h2>
        <p>NoEyesChat represents a paradigm shift in how we approach digital privacy. By proving that secure, private communication can be achieved with simple, transparent technologies, it challenges the notion that privacy requires complex, proprietary solutions.</p>
        
        <h3>Ongoing Development</h3>
        <ul>
            <li><strong>Multi-Party Encryption:</strong> Extending secure communication to group chats</li>
            <li><strong>File Sharing:</strong> Encrypted file transmission with automatic deletion</li>
            <li><strong>Voice/Video:</strong> Secure real-time multimedia communication</li>
            <li><strong>Mobile Applications:</strong> Native apps maintaining the same privacy principles</li>
        </ul>
        
        <h2>Impact and Recognition</h2>
        <p>The project has demonstrated that privacy-first design is not only possible but practical. By choosing transparency over complexity and privacy over convenience, NoEyesChat serves as a proof-of-concept for the future of secure digital communication.</p>
        
        <p>More than just a chat application, NoEyesChat is a statement: that in a world of surveillance capitalism, true privacy is still achievable through thoughtful design and unwavering commitment to user rights.</p>
        
        <h2>Technical Specifications</h2>
        <ul>
            <li><strong>Frontend:</strong> Vanilla HTML5, CSS3, ES6+ JavaScript</li>
            <li><strong>Encryption:</strong> Web Crypto API (AES-256-GCM, ECDH)</li>
            <li><strong>Communication:</strong> WebRTC for P2P, secure relay fallback</li>
            <li><strong>Hosting:</strong> Static hosting on Netlify for maximum transparency</li>
            <li><strong>Dependencies:</strong> Zero third-party libraries</li>
            <li><strong>Performance:</strong> <5KB initial load, progressive enhancement</li>
        </ul>
        
        <p>NoEyesChat proves that the most powerful security often comes from the simplest solutions, architected with privacy as the fundamental requirement rather than an afterthought.</p>
    `
};

/**
 * Enhanced Neural Network Animation System
 * Optimized for performance with object pooling and efficient DOM operations
 */
class NeuralNetworkManager {
    constructor() {
        this.container = document.getElementById('neuralNetwork');
        this.nodes = [];
        this.connections = [];
        this.pulses = [];
        this.animationId = null;
        this.lastUpdate = 0;
        this.updateInterval = 1000 / 30; // 30 FPS for better performance
        this.isVisible = true;
        
        // Object pools for performance
        this.nodePool = [];
        this.connectionPool = [];
        this.pulsePool = [];
        
        this.init();
        this.setupIntersectionObserver();
    }
    
    /**
     * Initialize the neural network
     */
    init() {
        this.createNodes();
        this.startAnimation();
    }
    
    /**
     * Use Intersection Observer to pause animations when not visible
     */
    setupIntersectionObserver() {
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    this.isVisible = entry.isIntersecting;
                    if (!this.isVisible && this.animationId) {
                        cancelAnimationFrame(this.animationId);
                        this.animationId = null;
                    } else if (this.isVisible && !this.animationId) {
                        this.startAnimation();
                    }
                });
            }, { threshold: 0.1 });
            
            observer.observe(this.container);
        }
    }
    
    /**
     * Create nodes with object pooling
     */
    createNodes() {
        const nodeCount = Math.min(25, Math.max(15, Math.floor(window.innerWidth / 50)));
        
        for (let i = 0; i < nodeCount; i++) {
            const node = this.getNodeFromPool();
            
            // Random position
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            
            node.style.left = `${x}%`;
            node.style.top = `${y}%`;
            node.style.animationDelay = `${Math.random() * 3}s`;
            
            this.container.appendChild(node);
            this.nodes.push({ 
                element: node, 
                x, 
                y,
                dx: (Math.random() - 0.5) * 0.05, // Slower movement for better performance
                dy: (Math.random() - 0.5) * 0.05
            });
        }
    }
    
    /**
     * Get node from pool or create new one
     */
    getNodeFromPool() {
        if (this.nodePool.length > 0) {
            return this.nodePool.pop();
        }
        
        const node = document.createElement('div');
        node.className = 'node';
        return node;
    }
    
    /**
     * Get connection from pool or create new one
     */
    getConnectionFromPool() {
        if (this.connectionPool.length > 0) {
            return this.connectionPool.pop();
        }
        
        const connection = document.createElement('div');
        connection.className = 'connection';
        return connection;
    }
    
    /**
     * Return connection to pool
     */
    returnConnectionToPool(connection) {
        if (connection.parentNode) {
            connection.parentNode.removeChild(connection);
        }
        this.connectionPool.push(connection);
    }
    
    /**
     * Create connections between nearby nodes using DocumentFragment
     */
    createConnections() {
        // Clear existing connections efficiently
        this.connections.forEach(conn => {
            this.returnConnectionToPool(conn.element);
        });
        this.connections.length = 0;
        
        const fragment = document.createDocumentFragment();
        
        for (let i = 0; i < this.nodes.length; i++) {
            for (let j = i + 1; j < this.nodes.length; j++) {
                const node1 = this.nodes[i];
                const node2 = this.nodes[j];
                
                // Calculate distance
                const dx = node1.x - node2.x;
                const dy = node1.y - node2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                // Only connect nodes that are close enough
                if (distance < 25) { // Reduced for performance
                    const connection = this.getConnectionFromPool();
                    
                    // Calculate position and rotation
                    const angle = Math.atan2(dy, dx) * 180 / Math.PI;
                    
                    connection.style.width = `${distance}%`;
                    connection.style.left = `${node1.x}%`;
                    connection.style.top = `${node1.y}%`;
                    connection.style.transform = `rotate(${angle}deg)`;
                    connection.style.opacity = 0.1 + Math.random() * 0.1;
                    
                    fragment.appendChild(connection);
                    this.connections.push({element: connection, node1, node2});
                }
            }
        }
        
        // Batch DOM operation
        this.container.appendChild(fragment);
    }
    
    /**
     * Optimized animation loop with throttling
     */
    animate = (currentTime) => {
        if (!this.isVisible) {
            this.animationId = null;
            return;
        }
        
        if (currentTime - this.lastUpdate >= this.updateInterval) {
            this.updateNodes();
            this.createConnections();
            this.lastUpdate = currentTime;
        }
        
        this.animationId = requestAnimationFrame(this.animate);
    }
    
    /**
     * Update node positions
     */
    updateNodes() {
        this.nodes.forEach(node => {
            // Update position
            node.x += node.dx;
            node.y += node.dy;
            
            // Bounce off edges
            if (node.x <= 0 || node.x >= 100) {
                node.dx *= -1;
                node.x = Math.max(0, Math.min(100, node.x));
            }
            if (node.y <= 0 || node.y >= 100) {
                node.dy *= -1;
                node.y = Math.max(0, Math.min(100, node.y));
            }
            
            // Apply new position using transform for better performance
            node.element.style.transform = `translate(${node.x}%, ${node.y}%)`;
        });
    }
    
    /**
     * Start animation loop
     */
    startAnimation() {
        if (!this.animationId) {
            this.animationId = requestAnimationFrame(this.animate);
        }
    }
    
    /**
     * Stop animation and cleanup
     */
    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        
        // Clear all elements
        this.nodes.forEach(node => {
            if (node.element.parentNode) {
                node.element.parentNode.removeChild(node.element);
            }
        });
        
        this.connections.forEach(conn => {
            this.returnConnectionToPool(conn.element);
        });
        
        this.nodes.length = 0;
        this.connections.length = 0;
    }
}

/**
 * Modal Management System
 * Consolidated modal handling for better code organization
 */
class ModalManager {
    constructor() {
        this.modals = {
            blog: document.getElementById('blogModal'),
            caseStudy: document.getElementById('caseStudyModal'),
            aiJourney: document.getElementById('aiJourneyModal'),
            skillStory: document.getElementById('skillStoryModal')
        };
        
        this.contentElements = {
            blog: document.getElementById('blogContent'),
            caseStudy: document.getElementById('caseStudyContent'),
            aiJourney: document.getElementById('aiJourneyContent'),
            skillStory: document.getElementById('skillStoryContent')
        };
        
        this.setupEventListeners();
    }
    
    /**
     * Setup all modal event listeners
     */
    setupEventListeners() {
        // Close buttons
        document.getElementById('closeBlogModal')?.addEventListener('click', () => this.closeModal('blog'));
        document.getElementById('closeCaseStudyModal')?.addEventListener('click', () => this.closeModal('caseStudy'));
        document.getElementById('closeAiJourneyModal')?.addEventListener('click', () => this.closeModal('aiJourney'));
        document.getElementById('closeSkillStoryModal')?.addEventListener('click', () => this.closeModal('skillStory'));
        
        // Modal triggers
        document.getElementById('readBlogBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.openModal('blog', CONTENT_DATA.blog);
        });
        
        document.getElementById('readBlog')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.openModal('blog', CONTENT_DATA.blog);
        });
        
        document.getElementById('aiJourneyBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.openModal('aiJourney', CONTENT_DATA.aiJourney);
        });
        
        document.getElementById('aiCaseStudyBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.openModal('caseStudy', CONTENT_DATA.caseStudy);
        });
        
        document.getElementById('viewCaseStudy')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.openModal('caseStudy', CONTENT_DATA.caseStudy);
        });
        
        // NoEyesChat Security Details button
        document.getElementById('noEyesChatDetails')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.openModal('caseStudy', CONTENT_DATA.noEyesChat);
        });
        
        // Skill story buttons
        document.querySelectorAll('.read-more-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const skill = e.target.getAttribute('data-skill');
                const story = CONTENT_DATA.skillStories[skill];
                
                if (story) {
                    document.getElementById('skillStoryTitle').textContent = story.title;
                    this.openModal('skillStory', story.content);
                }
            });
        });
        
        // Click outside to close
        Object.keys(this.modals).forEach(key => {
            this.modals[key]?.addEventListener('click', (e) => {
                if (e.target === this.modals[key]) {
                    this.closeModal(key);
                }
            });
        });
        
        // Escape key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                Object.keys(this.modals).forEach(key => {
                    if (this.modals[key]?.classList.contains('active')) {
                        this.closeModal(key);
                    }
                });
            }
        });
    }
    
    /**
     * Open modal with content
     */
    openModal(modalType, content) {
        if (this.modals[modalType] && this.contentElements[modalType]) {
            this.contentElements[modalType].innerHTML = content;
            this.modals[modalType].classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    
    /**
     * Close modal
     */
    closeModal(modalType) {
        if (this.modals[modalType]) {
            this.modals[modalType].classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
}

/**
 * Enhanced Form Handler with better error handling
 */
class FormHandler {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.messageElement = document.getElementById('formMessage');
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        if (this.form) {
            this.form.addEventListener('submit', this.handleSubmit.bind(this));
        }
    }
    
    async handleSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (!this.validateForm(data)) {
            return;
        }
        
        this.showMessage('Sending transmission...', 'success');
        
        try {
            // Netlify forms require form submission to the same URL
            const response = await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams(formData).toString()
            });
            
            if (response.ok) {
                this.showMessage('Transmission sent successfully! I will get back to you soon.', 'success');
                this.form.reset();
            } else {
                throw new Error('Server error');
            }
        } catch (error) {
            // Fallback: Let the form submit naturally to Netlify
            this.showMessage('Sending transmission...', 'success');
            setTimeout(() => {
                this.form.submit();
            }, 1000);
        }
    }
    
    validateForm(data) {
        const { name, email, subject, message } = data;
        
        if (!name || !email || !subject || !message) {
            this.showMessage('Please fill in all fields.', 'error');
            return false;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            this.showMessage('Please enter a valid email address.', 'error');
            return false;
        }
        
        return true;
    }
    
    showMessage(message, type) {
        if (this.messageElement) {
            this.messageElement.textContent = message;
            this.messageElement.className = 'form-message ' + type;
            
            if (type === 'success') {
                setTimeout(() => {
                    this.messageElement.style.display = 'none';
                }, 5000);
            }
        }
    }
}

/**
 * Navigation Handler with passive event listeners
 */
class NavigationHandler {
    constructor() {
        this.navToggle = document.getElementById('navToggle');
        this.navMenu = document.getElementById('navMenu');
        this.navLinks = document.querySelectorAll('.nav-link');
        
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        // Mobile navigation toggle
        this.navToggle?.addEventListener('click', () => {
            this.navMenu?.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on links
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.navMenu?.classList.remove('active');
            });
        });
        
        // Smooth scrolling for navigation links
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
            });
        });
    }
}

/**
 * Performance optimization utilities
 */
const PerformanceUtils = {
    /**
     * Debounce function for performance optimization
     */
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    /**
     * Throttle function for performance optimization
     */
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }
};

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize managers
    const neuralNetwork = new NeuralNetworkManager();
    const modalManager = new ModalManager();
    const formHandler = new FormHandler();
    const navigationHandler = new NavigationHandler();
    
    // Performance optimizations
    const handleResize = PerformanceUtils.debounce(() => {
        // Handle any resize-specific optimizations
        if (neuralNetwork) {
            neuralNetwork.destroy();
            neuralNetwork.init();
        }
    }, 250);
    
    window.addEventListener('resize', handleResize, { passive: true });
    
    // Cleanup on page unload
    window.addEventListener('beforeunload', () => {
        if (neuralNetwork) {
            neuralNetwork.destroy();
        }
    });
});
