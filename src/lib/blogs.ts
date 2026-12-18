import blog1Featured from "../assets/blogs/blog1.0.jpg";
import blog1Inline from "../assets/blogs/blog1.1.png";
import blog2Featured from "../assets/blogs/blog2.0.png";
import blog2Inline from "../assets/blogs/blog2.1.png";
import blog3Featured from "../assets/blogs/blog3Featured.jpeg"; 
import blog3Inline from "../assets/blogs/blog3Inline.jpeg";

export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "image"; src: string; alt: string }
  | { type: "list"; items: string[] }
  | { type: "numbered"; items: { title: string; text?: string }[] }
  | { type: "faq"; items: { question: string; answer: string }[] };

export interface Blog {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  featuredImage: string;
  content: BlogBlock[];
}

export const blogs: Blog[] = [
  {
    slug: "hotel-pbx-phones-the-future-of-smart-hotels",
    metaTitle: "Hotel PBX Phones: The Future of Smart Hotels",
    metaDescription:
      "Discover how AI-powered Hotel PBX Phones use voice commands to automate room controls, simplify guest requests, and improve hotel communication.",
    title:
      "Hotel PBX Phones: How Voice-Controlled AI Is Changing Hotel Communication",
    excerpt:
      "Discover how AI-powered Hotel PBX Phones use voice commands to automate room controls, simplify guest requests, and improve hotel communication.",
    category: "Hospitality",
    date: "November 04, 2026",
    readTime: "7 min read",
    featuredImage: blog1Featured,
    content: [
      {
        type: "paragraph",
        text: "Hotels are constantly searching for the new method to make their guests feel more relaxed– perhaps even more comfortable than home. And technology is opening up new doors all the time, particularly in the way hotels communicate. For instance, that room phone has been collecting dust for years. However, thanks to voice-activated AI, those PBX telephones have become something entirely different – They're virtual assistants waiting to be activated.",
      },
      {
        type: "paragraph",
        text: 'Imagine this: You\'re lying in bed and say, "A little cold tonight." You don\'t get up, search for a thermostat, call the front desk. Instead, your hotel\'s AI hears what you\'re saying, understands it, and solves the problem. Easy, quick, and frankly, you wonder why it took so long to reach this point.',
      },
      { type: "heading", text: "What Are Hotel PBX Phones, Really?" },
      {
        type: "paragraph",
        text: "Central to that communication system is a hotel PBX phone system, which links all of the guest rooms to hotel departments such as front desk, housekeeping, and room service through a single network. Old systems were simple: you dialed, you were connected, that was about it.",
      },
      {
        type: "paragraph",
        text: "Now it's different. PBX phones of today connect to AI and offer: talk, tap, or Both. Don't just pop a call through on that tiny box by your bed.",
      },
      { type: "heading", text: "How Do Voice-Controlled PBX Phones Work?" },
      {
        type: "paragraph",
        text: "AI minds, learns and runs. Forget codes, menus and awkward phrases. Just tell them how you're feeling and this tech will.",
      },
      { type: "paragraph", text: "Here's what it actually means in real life:" },
      {
        type: "list",
        items: [
          'You mumble, "It\'s cold." The heater turns on.',
          '"More towels, please" Housekeeping is informed immediately.',
          '"Can I order dinner?" It\'s already happening.',
          '"What is the time of my breakfast?"you now know, no having to find the answer.',
          '"Help!" An alarm sounds for the right personnel.',
        ],
      },
      {
        type: "paragraph",
        text: "AI isn't fussing over keywords. It understands all the ways we can ask for the same thing and simply delivers. No uncertainty.",
      },
      { type: "heading", text: "Why Voice-Controlled PBX Phones Matter" },
      {
        type: "numbered",
        items: [
          {
            title: "Hands-Free Comfort",
            text: "Speak up and let the system do it for you. No more searching for tiny buttons or scrolling through dodgy menus.",
          },
          {
            title: "Advanced Room Management",
            text: "Lights, temperature, curtains-adjust anything, just by talking.",
          },
          {
            title: "Quicker Service",
            text: "Gets you onto the right team quickly. Don't have to keep moving around the same question.",
          },
          {
            title: "Staff Can Focus",
            text: "AI can take care of the small stuff, freeing up the hotel staff to focus on the guest and the bigger issues.",
          },
          {
            title: "Personalized Stays",
            text: "AI remembers guest habits & preferences. And the more they return, the more personalized each visit becomes.",
          },
        ],
      },
      { type: "image", src: blog1Inline, alt: "WooHoo guest room assistant" },
      { type: "heading", text: "Meet the Woo Hoo® X-Series: Next-Level PBX" },
      {
        type: "paragraph",
        text: "The Woo Hoo® X Series takes things to the next level. This version is smaller, has a touchscreen, voice control, and more hotel system integrations. From the screen or voice command, anything can be done!",
      },
      {
        type: "paragraph",
        text: 'Suppose the guest says, "It\'s hot, and I\'d like a cheeseburger." And the result is:',
      },
      {
        type: "list",
        items: [
          "Cooking up the heat with Lutron controls.",
          "Sandwich order is entered into Simphony POS.",
          "Housekeeping receives notification for meal delivery through HotSOS.",
          "OPERA PMS tracks it all, and it all goes on your bill.",
        ],
      },
      {
        type: "paragraph",
        text: "Just one request and it's handled-no phone menus, no chasing down staff. Woo Hoo® X-Series does without a camera to make privacy a top priority, provides excellent JBL quality sound, and interfaces with more than 50 hotel systems. Let the guest talk, touch, or combine the two-we make it easy.",
      },
      { type: "heading", text: "What's Next for Hotel PBX Phones?" },
      {
        type: "paragraph",
        text: "Hotel tech is evolving fast. In the near future, a simple press of a handset to ask for more towels will be just as quaint as a rotary dial. Meet the all-in-one wizard: your phone, your assistant, your dashboard. Your guests get immediate service. Your staff get big tasks to do.",
      },
      {
        type: "paragraph",
        text: "Hotels aren't just replacing their phones-they're reinventing the guest experience from the ground up.",
      },
      { type: "heading", text: "Final Thoughts" },
      {
        type: "paragraph",
        text: "These aren't your traditional hotel phones. They're smarter now-very smart. This next-generation of PBX hotel phones does more than establish a call; it hears, it learns, and it responds. Powered by artificial intelligence and intelligent technology- like Woo Hoo® X-Series- guestrooms are becoming more of a bespoke, immersive space.",
      },
      { type: "heading", text: "Commonly Asked Questions" },
      {
        type: "faq",
        items: [
          {
            question: "What are Hotel PBX Phones?",
            answer:
              "They're the hotel room phones that are supposed to connect you to various departments, but with AI, they can do much more-control the room, order room service, and more-all through your voice.",
          },
          {
            question: "How do Voice-Controlled PBX Phones Work?",
            answer:
              "It's easy. You tell us what you need and the AI takes care of it, whether you want something in your room, to know more, or to get some assistance.",
          },
          {
            question: "Are these phones voice controlled to adjust room temperature?",
            answer: "Yes-just tell them what you want and you're good to go.",
          },
          {
            question: "How do these new models enhance the guest journey?",
            answer:
              "They speed up everything. It's easy and fast to get things done. No waiting, no needing to figure out what they want, just tell them!",
          },
          {
            question: "How do old and AI based PBX phones compare?",
            answer:
              "Old ones only connect you with someone. AI ones hear you say what you want, make adjustments, and do something about it.",
          },
          {
            question: "Do these systems link up with hotel management software?",
            answer:
              "They do. The best AI PBX systems can integrate with hotel management, POS, and all the other apps that you use to make it easier to keep things running seamlessly.",
          },
          {
            question: "What is the Woo Hoo® X-Series?",
            answer:
              "Not just a desk assistant. Smart Beings in-room Assistant with all the bells and whistles: Touchscreen, voice, loud audio, and loads of integration with hotel software.",
          },
          {
            question: "So what does it all mean?",
            answer:
              "Hotels are jumping on the voice AI and smart bandwagon. Bookings will only get easier, more streamlined and a lot more intuitive.",
          },
        ],
      },
    ],
  },
  {
    slug: "ai-powered-hotel-automation-for-smarter-guest-rooms",
    metaTitle: "AI-Powered Hotel Automation for Smarter Guest Rooms",
    metaDescription:
      "Discover how AI-powered hotel automation uses voice control to connect room devices, simplify guest requests and create smarter hotel experiences.",
    title: "AI-powered hotel automation: voice control for guest rooms",
    excerpt:
      "Discover how AI-powered hotel automation uses voice control to connect room devices, simplify guest requests and create smarter hotel experiences.",
    category: "Hospitality",
    date: "November 18, 2026",
    readTime: "5 min read",
    featuredImage: blog2Featured,
    content: [
      {
        type: "paragraph",
        text: "Guests arrive expecting the convenience they have at home: a quick answer, a light that responds, a request that reaches someone. AI-powered hotel automation connects room technology, hotel services and the systems the hotel runs on, so a guest can speak to change the room or ask for something instead of working through switches, apps and phone menus.",
      },
      { type: "heading", text: "What it is" },
      {
        type: "paragraph",
        text: "AI-powered hotel automation combines AI, voice assistants, connected devices and software integrations. A guest asks for the lights to dim, the temperature to drop, fresh towels, or the restaurant hours. The assistant reads the request and, where the integration exists, carries it out or passes it to the department that handles it.",
      },
      { type: "heading", text: "Voice control" },
      {
        type: "paragraph",
        text: 'Voice is the part guests notice. A guest says "the room is too cold" and the system reaches the climate control and moves the setpoint within the limits the hotel has set. Lights, curtains, entertainment and housekeeping requests work the same way once they are connected. Speaking is easier than switching when you are unpacking, holding a bag, or already lying down.',
      },
      { type: "image", src: blog2Inline, alt: "Voice controlled guest room" },
      { type: "heading", text: "The room and the rest of the hotel" },
      {
        type: "paragraph",
        text: "A voice assistant gives guests one entry point for room controls, entertainment, guest directories, digital menus and requests to other departments. Where the hotel has integrated its property management system (PMS), point-of-sale (POS) software or other hospitality tools, the assistant can reach those too, which shortens the distance between what a guest asks for and what the hotel does about it. A guest can look up a service and place a request through the same interface, and the details arrive in the system or with the team that owns the task. Which actions are available depends on a hotel's integrations and how they are configured.",
      },
      { type: "heading", text: "Preferences and access" },
      {
        type: "paragraph",
        text: "Connected rooms make preferences easier to keep. With the right integrations and permissions, a guest can set lighting and temperature the way they like it and find dining, wellness and other services in a digital menu instead of a printed guide or a call to the desk. Services are easier to find, and staff spend less time answering questions a screen could have answered.",
      },
      { type: "heading", text: "What it does for hotel teams" },
      {
        type: "paragraph",
        text: "Requests that arrive digitally and route to the right department are easier to track than ones taken by phone and written on a pad. Repetitive jobs shrink, teams hand work to each other with fewer gaps, and staff get time back for the parts of service that need a person. Where the integrations allow it, staff can also see service requests, device status and usage patterns, which helps them spot recurring problems and plan maintenance. Not every interaction needs automating, but most of the routine ones can go.",
      },
      { type: "heading", text: "Why a voice platform such as WooHoo" },
      {
        type: "paragraph",
        text: "SmartBeings builds WooHoo, a voice-enabled system for guest rooms and hotel services that puts room controls, service requests and hotel systems in one place. The room phone, the speaker, the display and the service menu become parts of one interface rather than four separate things to learn. WooHoo works with hospitality systems and voice-led interaction, so guests can ask for information or a service without going looking for it. Guests use this technology in a private room, so the platform has to be built with that in mind. It also has to be something guests can work out without instructions and staff can run without a training week, and it has to fit the technology the hotel already installed.",
      },
      { type: "heading", text: "Where this is going" },
      {
        type: "paragraph",
        text: "Guests will keep expecting hotel technology to be simple and quick. Voice gives them one way to reach a connected room, and integrations do the rest out of sight. Hotel systems that talk to each other matter more than another screen on the wall. With voice at the front and integrations behind it, a stay takes less effort to manage, and a request spends less time waiting for someone to notice it.",
      },
      { type: "heading", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            question: "What is AI-powered hotel automation?",
            answer:
              "It uses AI, voice assistants, connected devices and software integrations to simplify guest interactions and support hotel operations.",
          },
          {
            question: "How does voice-controlled hotel automation work?",
            answer:
              "A guest speaks a request. The system interprets it and, when it is connected to the relevant device or hotel platform, performs the action or forwards the request to the team that handles it.",
          },
          {
            question: "What can guests control with a hotel voice assistant?",
            answer:
              "Depending on the setup: lighting, room temperature, curtains and entertainment, plus dining information, housekeeping, room service and other hotel services.",
          },
          {
            question: "Can it connect to the systems a hotel already runs?",
            answer:
              "Yes, with supported property management systems, POS software and other hotel technology. Which functions work depends on compatibility and configuration.",
          },
          {
            question: "Does automation replace hotel staff?",
            answer:
              "No. It takes repetitive work off them and routes requests, but personal service, complicated requests and the parts of a stay people remember still need people.",
          },
          {
            question: "How does WooHoo fit in?",
            answer:
              "WooHoo, from SmartBeings, brings voice interaction and connected guest room technology together so guests can reach room controls and hotel services through one platform.",
          },
          {
            question: "Can it handle room service requests on its own?",
            answer:
              "A guest asks by voice, and the integrated system reads the request and sends it to the department that fulfils it.",
          },
          {
            question: "How does voice control improve the stay?",
            answer:
              "Guests control the room, find services and make requests in ordinary language, which saves them a walk to the desk or a search for the right app.",
          },
        ],
      },
    ],
  },
{
    slug: "ai-coplot-for-hotels-smarter-hotel-operations",
    metaTitle: "AI Copilot for Hotels: Smarter Hotel Operations",    
    metaDescription:
      "Discover how an AI Copilot for Hotels connects systems, automates workflows and improves guest experiences through intelligent hotel operations.",
    title: "AI Copilot for Hotels: transforming hotel operations with intelligent automation",
    excerpt:
      "Discover how an AI Copilot for Hotels connects systems, automates workflows and improves guest experiences through intelligent hotel operations.",
    category: "Hospitality",
    date: "December 10, 2026",
    readTime: "5 min read",
    featuredImage: blog3Featured,
    content: [
      {
        type: "paragraph",
        text: `Hotels are turning to artificial intelligence to make their operations run more smoothly, give guests a better stay and base their decisions on firmer numbers. With an <a href="https://smartbeings.com">AI Copilot for Hotels</a>, staff get an assistant that understands a plain-language request, tracks down the information behind it, digs into operational data and handles the routine tasks that eat up the day. No more hopping between dashboards, platforms and reports. A team member simply asks a question and the answer comes back, since the connected systems do the searching behind the scenes. And the time that frees up can go where it matters most: to the guest standing at the front desk.`,
      },
      { type: "heading", text: "What is an AI Copilot for Hotels?" },
      {
        type: "paragraph",
        text: `It's an assistant designed to help hotel staff with day-to-day operational information, routine tasks and the decisions that come with running a property. Using <a href="https://www.infor.com/industries/hospitality/ai-in-hospitality">artificial intelligence, natural language processing and connections to hotel systems</a>, it works out what someone is asking and gives back an answer they can use.Say a hotel manager wants to know How many rooms are available for tonight? or How many room service requests are still pending? They just type it in. The copilot pulls the numbers from the connected platforms and lays them out so they're easy to take in at a glance, which means the manager doesn't have to open each system and check by hand.`,
      },
      { type: "heading", text: "Simplifying hotel operations through AI" },
      {
        type: "paragraph",
        text: 'A hotel is never just one department. The front desk, housekeeping, food and beverage, reservations and maintenance are all running at once, and each one generates information the others depend on. An AI Copilot ties that information together across the hotel management systems it works with. Whether its room availability, booking trends, pending requests, housekeeping updates or how operations are performing, staff can just ask, without jumping from one application to the next. Managers get a clearer picture of whats happening across departments, and request land with the right person faster.',
      },
      { type: "heading", text: "Natural language interaction for faster decisions" },
      {
        type: "paragraph",
        text: "Hotel software tends to take it for granted that you already know where the data is stored. You open a menu, set a filter, run a report. A copilot works differently: you just ask, the same way you'd ask a coworker.",
      },
       {
        type: "list",
        items: [
          'How many guests are checking in today?',
          'Which rooms are currently awaiting housekeeping?',
          'What were our restaurant sales last weekend?',
          'How many subscribers or loyalty members renewed their plans this month?',
        ],
      },
      {
        type: "paragraph",
        text: "Every one of those questions draws on a different data source and needs a different calculation. The assistant works out which one applies and answers what was actually asked.",
      },
      { type: "heading", text: "Connecting hotel systems into one intelligent ecosystem" },
      {
        type: "paragraph",
        text: "An AI Copilot can only be as helpful as the systems it's able to reach. Most properties run a property management system, a point of sale, housekeeping software, guest service platforms and room automation, and when those all sit apart, even a simple task can mean logging into several different applications.",
      },
      {
        type: "paragraph",
        text: `An <a href="https://www.infor.com/industries/hospitality/agentic-ai-for-hospitality">integrated AI layer</a> pulls them closer together. If a guest asks the in-room assistant for extra towels, the request can go straight to housekeeping. If they order dinner to the room, it can be sent to the POS, with the charge posted through the property management platform.`,
      },
      {
        type: "paragraph",
        text: `<a href="https://www.infor.com/industries/hospitality/agentic-ai-for-hospitality">Agentic AI</a> goes a step further by actually doing the work. AI agents can carry out supported actions across the connected systems, staying within the permissions and workflows the hotel has set up.`,
      },
      { type: "image", src: blog3Inline, alt: " WooHoo X-Series hotel automation device enabling guests to request housekeeping, fresh towels, toiletries, and room amenities through a smart touchscreen" },

      { type: "heading", text: "Improving guest experiences with connected AI assistants" },
      {
        type: "paragraph",
        text: "Some of this technology lives right in the guest room. With a voice-enabled assistant, guests can ask for room service, housekeeping, hotel information or entertainment, or adjust the room settings, without digging through a menu or phoning three different departments.",
      },
       {
        type: "paragraph",
        text: `<a href="https://smartbeings.com/x-series">SmartBeings' WooHoo X-Series</a> brings voice and touch together in a single in-room device. It comes with JBL by Harman audio and a 7-inch touch display, plus more than 50 hospitality integrations that link guests to hotel services and room controls. There's also an AI Recommendation Engine, which lets hotels put the right services and offers in front of guests at the right moment and, in turn, open up new ancillary revenue.`,
      },
      { type: "heading", text: "Supporting hotel staff without replacing human hospitality" },
      {
        type: "paragraph",
        text: "A copilot takes over the repetitive admin, the digging for information and the routine requests. That frees staff to spend more time on personal service, on guests who have concerns, and on the situations that call for a judgement call. Managers benefit too, since they get insight that helps them spot issues that keep coming up and see how the team is performing. But the part that makes a guest feel looked after still belongs to the people.",
      },
      { type: "heading", text: "The future of AI copilots in hospitality" },
      {
        type: "paragraph",
        text: "What a hotel can do next comes down to how well its systems work together. Conversational AI, agentic workflows, voice and integrations are what make it possible to run operations through a single assistant rather than a patchwork of separate platforms.",
      },
       {
        type: "paragraph",
        text: "That's the thinking behind what SmartBeings is building: the WooHoo hospitality ecosystem and an agentic operating system that pairs voice-enabled guest interactions with connections into hotel systems. Properties that get their systems wired together now won't have as much to untangle when the next capability comes along.",
      },
      { type: "heading", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            question: "What is an AI Copilot for Hotels?",
            answer:
              "AI Copilot for Hotels is an AI-powered assistant that helps hotel staff look up information, run routine workflows and make operational decisions, all through everyday conversation.",
          },
          {
            question: " How does an AI Copilot improve hotel operations?",
            answer:
              "It pulls up information, takes the hassle out of reporting, coordinates requests and links departments together. That means less repetitive manual work and a clearer picture of the property for managers.",
          },
          {
            question: "Can an AI Copilot integrate with existing hotel management systems?",
            answer:
              "Yes, as long as the platforms are compatible. It can connect with PMS, POS, housekeeping, guest service and other hospitality systems to get at the right information and support daily workflows.",
          },
          {
            question: "Can hotel employees interact with an AI Copilot using voice commands?",
            answer:
              "Yes. Voice-enabled assistants let staff and guests simply speak, so asking for information, reaching a service or adjusting supported room features takes less time.",
          },
          {
            question: "What is the difference between an AI Copilot and a traditional hotel chatbot?",
            answer:
              "A traditional chatbot can only answer the questions it was set up for. An AI Copilot handles more open requests, draws on connected operational data and can take supported actions through integrated systems.",
          },
          {
            question: "Can AI Copilots help hotels increase revenue?",
            answer:
              "Yes. AI-driven recommendations help hotels promote relevant services and make them easier for guests to spot, which opens up more chances for ancillary revenue.",
          },
          {
            question: "Does an AI Copilot replace hotel employees?",
            answer:
              "No. It handles the repetitive tasks and information lookups, so staff have more time for personal guest service and the more complex parts of their jobs.",
          },
          {
            question: "How does SmartBeings support AI-powered hospitality?",
            answer:
              "SmartBeings builds WooHoo along with an agentic AI ecosystem for hospitality, tying together voice technology, touch displays, guest interactions and connections to hotel systems.",
          },
        ],
      },
    ],
  },
];

export const getBlogBySlug = (slug?: string): Blog | undefined =>
  blogs.find((blog) => blog.slug === slug);

export const getRelatedBlogs = (slug: string, limit = 2): Blog[] =>
  blogs.filter((blog) => blog.slug !== slug).slice(0, limit);
