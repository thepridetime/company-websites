import { ImageWithFallback } from "../figma/ImageWithFallback";
import { PrideTimesAd } from "../AdSenseSlots";
import {
  BookOpen,
  Download,
  Crown,
  ChevronLeft,
  ChevronRight,
  Play,
  FileText,
  Sparkles,
  X,
  ArrowRight,
  Compass,
  Users,
  TrendingUp,
  Clock,
  Lock,
} from "lucide-react";
import { Link } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { useState, useEffect } from "react";
import { downloadExecutiveReport } from "../../../lib/reportDownload";
import { createPortal } from "react-dom";

import AxisImg from "../../../imports/Axis03.png";
import ErikaImg from "../../../imports/Erika.png";
import ErikaImg1 from "../../../imports/Erika01.png";
import ErikaImg2 from "../../../imports/Erika02.png";
import EyeslImg1 from "../../../imports/Eyesl01.png";
import EyeslImg2 from "../../../imports/Eyesl02.png";
import EddieImg from "../../../imports/Eddie.png";
import TribeImg from "../../../imports/TribePay.png";
import TribePayImg from "../../../imports/TribePay04.png";
import ceoJensenHuang from "../../../imports/ceo-jensen-huang.png";
import ptGlobalMarkets from "../../../imports/pt-global-markets.png";
import Faiz from "../../../imports/Faiz-Anwer.png";
import uf from "../../../imports/uf.png";
import PureingoImg from "../../../imports/Cover-Magazine.png";
import JawaharImg from "../../../imports/Jawahar-Lalla.png";
import ufahamuLogo from "../../../imports/ufahamu-logo.jpg";
import danielStage1 from "../../../imports/daniel-otieno-stage1.jpg";
import danielStage2 from "../../../imports/daniel-otieno-stage2.jpg";
import danielMic from "../../../imports/daniel-otieno-mic.jpg";
import danielPortrait from "../../../imports/daniel-otieno-portrait.jpg";
/* =========================================================
   SECTION HEADER
   ========================================================= */

function SH({
  title,
  icon: Icon,
}: {
  title: string;
  icon?: React.ComponentType<{
    size?: number;
    className?: string;
  }>;
}) {
  return (
    <div className="mb-5 flex items-center justify-between border-b-2 border-black pb-2">
      <div className="flex items-center gap-2">
        {Icon && <Icon size={14} className="text-gray-400" />}

        <h2 className="font-serif text-2xl leading-snug">
          {title}
        </h2>
      </div>

      <span className="hidden h-[2px] w-6 bg-red-600 sm:block" />
    </div>
  );
}

/* =========================================================
   MAGAZINE ARTICLE DATA
   ========================================================= */

const Articles = [
  
  {
    id: 1,
    month: "December 2026",
    editionLabel: "DECEMBER 2026",
    headline:
      "Entrepreneur | Business Growth & Technology Strategist",
    dek: "Founder, Techno Brainz | CoFounder, Founder Yatra",
    image: Faiz,
    premium: false,
    category: "Business",
    author: "The Pride Times Editorial Desk",
    readTime: "12 min read",
    content: `
In an increasingly interconnected business landscape, the distinction between technology, marketing and entrepreneurship is becoming less defined. Businesses no longer compete solely on the strength of their products or services; they compete on their ability to innovate, adapt, build visibility and translate opportunities into sustainable growth. Working at this intersection is Faiz Anwer, an entrepreneur and Business Growth & Technology Strategist, and the founder of Techno Brainz.
Since establishing technobrainz.in in 2022, Faiz has been building a business ecosystem around technology, digital transformation, marketing and strategic business development. His approach extends beyond conventional marketing practices, focusing instead on how organisations can align technology, customer acquisition, brand positioning and execution to create measurable business outcomes.

His entrepreneurial journey reflects a broader understanding of how businesses evolve. From digital marketing and technology solutions to brand development, performance campaigns, web and application development, and AI-powered automation, his work revolves around one central question: how can businesses turn their potential into practical, scalable opportunities?
A significant dimension of his professional journey lies in connecting academia with industry. Through workshops, institutional collaborations and professional training engagements, Faiz has worked with students and educational institutions across India, bringing industry-oriented perspectives into classrooms. His focus is on bridging the gap between academic knowledge and real-world business requirements, particularly in emerging areas such as artificial intelligence, digital marketing, entrepreneurship, search technologies and business innovation.
For management students, technology learners and aspiring entrepreneurs, this intersection is increasingly important. Understanding business is no longer limited to textbooks, just as understanding technology is no longer restricted to technical professionals. The future belongs to individuals who can connect strategy with execution, ideas with markets, and innovation with commercial viability.
Beyond education, Faiz is equally interested in the evolving startup ecosystem. He believes early-stage founders need more than encouragement and investment; they need access to the right strategic thinking, technology infrastructure, market positioning and customer acquisition capabilities. This philosophy informs his interest in collaborating with startup incubators, emerging ventures and established businesses seeking to strengthen their market presence.
His perspective on entrepreneurship is grounded in execution rather than terminology. A compelling idea becomes a business only when it finds its audience, establishes credibility and develops a sustainable operating model.

As artificial intelligence reshapes industries and traditional business models undergo rapid transformation, Faiz sees an opportunity to build stronger bridges between education, technology and enterprise. His larger ambition is to contribute to an ecosystem where institutions develop industry-ready talent, startups gain access to practical growth capabilities, and businesses embrace technology as a strategic advantage.
For Faiz Anwer, the future of business is not about choosing between marketing, technology or entrepreneurship. It is about understanding how all three work together to create meaningful growth.
`,
  },
    {
    id: 10,
    month: "December 2026",
    editionLabel: "DECEMBER 2026",
    headline: "Jawahar B Lalla",
    dek: "Technology & IT Consultant / Writer/Speaker/ Blogger/ Podcaster/ Digital Influencer.",
    image: JawaharImg,
    images: [JawaharImg],
    premium: false,
    category: "Technology",
    author: "The Pride Times Editorial Desk",
    readTime: "1 min read",
    content: `
I'm Jawahar B Lalla, leveraging 40+ years of senior management, sales, and business development expertise in the tech and IT sectors to drive growth. Currently, I guide top multinational corporations in India towards innovative Go-to-Market strategies and cutting-edge technological projects. As a Technology & IT Consultant, Writer, Blogger, Podcaster, Speaker, Event Judge, and Digital Influencer, my mission is to empower mentor & inspire.

𝒥𝒶𝓌𝒶𝒽𝒶𝓇 𝐵. 𝐿𝒶𝓁𝓁𝒶
Technology & IT Consultant / Writer/Speaker/ Blogger/ Podcaster/ Digital Influencer.
`,
  },
    {
    id: 9,
    month: "December 2026",
    editionLabel: "DECEMBER 2026",
    headline: "I Just Wanted the Masala to Taste Like Masala",
    dek: "The story behind Pureingo Masala, a homegrown Indian spice brand built around a simple idea: bringing back the natural aroma, flavour and purity of everyday spices.",
    image: PureingoImg,
    images: [PureingoImg],
    premium: false,
    category: "Business",
    author: "Rijvan, Founder of Pureingo Masala",
    readTime: "2 min read",
    content: `
The story behind Pureingo Masala, a homegrown Indian spice brand built around a simple idea: bringing back the natural aroma, flavour and purity of everyday spices.

My name is Rijvan, and I am the founder of Pureingo Masala.
I didn't start this business with a detailed business plan or some grand entrepreneurial vision. It began with something much simpler, something most Indian households might relate to.

You open a packet of masala, add it to the kadhai, and wait for that familiar aroma. But sometimes, it just isn't there. The colour looks right, but the flavour feels flat. You add a little more, hoping it will make a difference, but somehow the food still doesn't taste the way it should.

Anyone who has grown up eating home-cooked Indian food knows what I am talking about.

Good turmeric has a distinct earthy aroma. Fresh red chilli brings both colour and flavour. And when you open a packet of freshly ground garam masala, its fragrance should be noticeable even before it reaches the pan.

Spices are delicate. Excessive heat during processing can affect their natural fragrance and flavour. A fine powder might look perfectly uniform, but that alone doesn't tell you whether the spice has retained its original qualities.

For me, quality isn't just about how a product looks when someone opens the packet. It's about what happens when that person starts cooking with it.

It was never about making something unnecessarily complicated.

I just wanted the masala to taste like masala.

Pureingo Masala — Pure Taste. Real Spices.
`,
  },
{
    id: 2,
    month: "August 2026",
    editionLabel: "AUGUST 2026",
    headline:
      "Healthcare 2030: The Biotech Revolution Saving Millions of Lives",
    dek: "The biotech revolution saving millions of lives.",
    image: ErikaImg,
    images: [ErikaImg, ErikaImg1, ErikaImg2],
    premium: false,
    category: "Healthcare",
    author: "The Pride Times Health Desk",
    readTime: "10 min read",
    content: `
Biotechnology is transforming modern medicine.

From gene editing to advanced diagnostics, researchers are developing technologies that could change how diseases are detected, treated and prevented.

GENE EDITING

Gene-editing technologies have created new possibilities for treating diseases associated with specific genetic mutations.

The field continues to evolve as researchers work on improving precision, safety and accessibility.

DIGITAL HEALTH

Artificial intelligence is increasingly being used to analyze medical data, support diagnostics and accelerate research.

Healthcare organizations are also adopting digital systems that allow patients and clinicians to access information more efficiently.

THE FUTURE OF MEDICINE

The healthcare industry is moving toward more personalized approaches to treatment.

Instead of relying exclusively on generalized therapies, researchers are exploring treatments designed around individual biological characteristics.

The combination of biotechnology, AI and advanced diagnostics could become one of the defining healthcare trends of the coming decade.
`,
  },

  {
    id: 8,
    month: "December 2026",
    editionLabel: "DECEMBER 2026",
    headline:
      "Daniel Otieno: Giving Every Learner a Voice Through Artificial Intelligence",
    dek: "Every child deserves the opportunity to learn, to be understood, and to reach their full potential. Technology should open doors, not create barriers.",
    image: uf,
    images: [uf, danielPortrait, danielStage1, danielStage2, danielMic, ufahamuLogo],
    premium: false,
    category: "Technology",
    author: "Daniel Otieno, Founder & CEO of Ufahamu.ai",
    readTime: "4 min read",
    content: `
"Every child deserves the opportunity to learn, to be understood, and to reach their full potential. Technology should open doors not create barriers."

Some innovations begin in research laboratories. Others are born in boardrooms. For Daniel Otieno, innovation began in the classroom.

For more than twenty years, Daniel has dedicated his life to one mission: helping every learner discover their potential. His journey started in 2005 after completing his Primary Teacher's Certificate, when he walked into his first classroom with a passion for teaching and a determination to make a lasting difference in the lives of children.

Teaching quickly became more than a career it became his life's purpose.

Believing that effective educators never stop learning, Daniel continued his own academic journey while teaching full-time. In 2013, he earned a Bachelor of Education (Arts) from the University of Nairobi, strengthening both his professional knowledge and his conviction that education remains the most powerful tool for transforming lives and communities.

Throughout his career, Daniel has served in government schools, leading private schools, and international institutions, giving him a unique perspective on the diverse educational needs of learners. His experience spans teaching Mathematics, Science, Geography, Global Perspectives, and other key subjects, while also serving as a homeroom teacher, preparing learners for Cambridge Checkpoint assessments, mentoring students, and supporting whole-school academic excellence. Today, he teaches within the international curriculum, where he continues to inspire learners through innovative, student-centered teaching practices.

Yet despite working in different schools and educational systems, Daniel noticed one challenge that remained unchanged.

He encountered countless intelligent, creative, and capable learners who struggled with reading and writing not because they lacked ability, but because traditional teaching methods were not designed for the way they learned. Many of these learners had dyslexia. Watching gifted children lose confidence simply because they learned differently left a lasting impression on him.

Instead of accepting this as an unavoidable reality, Daniel asked himself a simple but powerful question:

"What if technology could adapt to the learner instead of expecting the learner to adapt to technology?"

That question became the foundation of Ufahamu.ai, an educational technology company he founded and now leads as Founder and Chief Executive Officer.

Ufahamu.ai is a voice-first learning support platform designed specifically for learners and students with dyslexia while improving literacy for all learners. Built on the power of artificial intelligence and natural voice interaction, the platform enables learners to communicate, read, and learn in ways that match their individual strengths. By reducing barriers associated with reading and writing, Ufahamu.ai empowers learners to build confidence, improve literacy, and achieve academic success.

The platform reflects Daniel's unwavering belief that every learner deserves to be heard. Rather than forcing learners to conform to technology, Ufahamu.ai adapts to each learner's unique needs through personalized support, intelligent feedback, and accessible learning experiences. It also provides teachers and parents with practical tools to better support learners both inside and outside the classroom.

Daniel firmly believes that artificial intelligence is not here to replace teachers. Instead, it should empower educators by providing personalized learning support that allows teachers to focus on what matters most mentoring, inspiring, and nurturing every learner. His vision is an education system where technology enhances human connection rather than replacing it.

His commitment to innovation is matched by an unwavering commitment to lifelong learning. Throughout his career, Daniel has continuously invested in professional development, completing training in AI literacy, educational leadership, safeguarding, digital literacy, coding and robotics, monitoring and evaluation, mental health awareness, and the Cambridge curriculum. These experiences have enabled him to bridge the worlds of education and technology while ensuring that innovation remains grounded in the real needs of learners and teachers.

Today, Daniel continues to balance two complementary roles: classroom educator and educational technology entrepreneur. Remaining actively engaged in teaching ensures that every innovation developed through Ufahamu.ai is informed by authentic classroom experience and the everyday realities faced by teachers, learners, and parents.

Looking ahead, Daniel envisions Ufahamu.ai transforming literacy education not only in Kenya but across Africa and the world. His ambition is to see every learner regardless of learning differences—gain equal access to quality education through inclusive, voice-powered artificial intelligence. He believes Africa has the talent, creativity, and determination to build world-class educational technologies capable of solving global challenges.

From a young teacher beginning his career in 2005 to an educator, innovator, and CEO, Daniel Otieno's journey is a story of resilience, continuous learning, and purposeful leadership. It demonstrates that true innovation is born not from technology alone, but from compassion, experience, and the courage to solve problems that matter.

Today, Daniel is not simply teaching lessons in a classroom he is helping shape the future of education. Through Ufahamu.ai, he is giving learners a voice, empowering teachers with intelligent tools, improving literacy, and proving that when education and artificial intelligence work together, every learner has the opportunity to succeed.

"When we give every learner a voice, we don't just improve literacy we unlock human potential. That is the future I am committed to building."
`,
  },
  {
    id: 3,
    month: "July 2026",
    editionLabel: "JULY 2026",
    headline:
      "The Electric Future: How EVs Are Rewriting the Rules of Mobility",
    dek: "How EVs are rewriting the rules of mobility.",
    image: EyeslImg1,
    images: [EyeslImg1, EyeslImg2],
    premium: false,
    category: "Technology",
    author: "The Pride Times Mobility Desk",
    readTime: "8 min read",
    content: `
Electric vehicles are changing the automotive industry.

The transformation extends beyond replacing combustion engines with electric motors. It is also reshaping battery manufacturing, charging infrastructure, software and automotive supply chains.

BATTERY TECHNOLOGY

Battery technology remains one of the most important areas of competition in the EV industry.

Manufacturers are working to increase energy density, reduce costs and improve charging performance.

SOFTWARE-DEFINED VEHICLES

Modern vehicles increasingly rely on software.

Vehicle manufacturers are developing connected platforms capable of receiving software updates, collecting data and supporting new digital services.

THE CHARGING NETWORK

Charging infrastructure will remain critical as EV adoption grows.

Governments, utilities and private companies are investing in charging networks designed to support both urban drivers and long-distance travel.

THE NEXT AUTOMOTIVE INDUSTRY

The future automotive market will increasingly combine manufacturing, software, energy and digital services.

Companies that adapt to these changes will operate in an industry fundamentally different from the traditional automobile business.
`,
  },

  {
    id: 4,
    month: "June 2026",
    editionLabel: "JUNE 2026",
    headline:
      "Person of the Year: The Leaders Who Shaped the New Business Era",
    dek: "The leaders who shaped the new business era.",
    image: EddieImg,
    images: [EddieImg, TribeImg, TribePayImg],
    premium: false,
    category: "Leadership",
    author: "The Pride Times Editorial Desk",
    readTime: "11 min read",
    content: `
Leadership is being transformed by technology, global competition and changing expectations from employees and consumers.

The leaders featured in this edition represent different approaches to innovation, organizational growth and long-term strategy.

TECHNOLOGY LEADERS

Technology executives continue to influence industries far beyond software.

Artificial intelligence, cloud computing, semiconductors and robotics are becoming central components of the global economy.

BUSINESS TRANSFORMATION

Successful organizations increasingly need leaders who can manage technological change while maintaining a clear organizational strategy.

THE NEXT GENERATION OF LEADERSHIP

Future leadership will require a combination of technical understanding, strategic thinking and the ability to operate across international markets.

The Pride Times examines the people and ideas influencing this new era of business.
`,
  },
  {
    id: 5,
    month: "May 2026",
    editionLabel: "MAY 2026",
    headline:
      "AI Infrastructure & Neural Architecture: Inside the Enterprise Shift",
    dek: "How executive teams are scaling autonomous systems and data pipelines.",
    image: ErikaImg1,
    images: [ErikaImg1, ErikaImg2, ErikaImg],
    premium: false,
    category: "Business",
    author: "The Pride Times Enterprise Desk",
    readTime: "9 min read",
    content: `
Enterprise software and AI infrastructure are converging faster than any previous computing cycle.

This special edition examines how global boards and chief technology officers are turning model capabilities into measurable operational leverage.
`,
  },
  {
    id: 6,
    month: "April 2026",
    editionLabel: "APRIL 2026",
    headline:
      "Fintech Frontiers: Rebuilding Cross-Border Payments for Emerging Markets",
    dek: "Digital rails, financial inclusion, and the next wave of banking innovation.",
    image: TribePayImg,
    images: [TribePayImg, EddieImg, TribeImg],
    premium: false,
    category: "Leadership",
    author: "The Pride Times Finance Desk",
    readTime: "10 min read",
    content: `
Cross-border settlement and mobile-first banking are unlocking growth across high-velocity emerging economies.

Founders and regulators share how modern payment infrastructure is expanding access for millions of unbanked households and SMEs.
`,
  },
  {
    id: 7,
    month: "March 2026",
    editionLabel: "MARCH 2026",
    headline:
      "Sustainable Livelihoods & Global Impact: Building Resilient Communities",
    dek: "Vocational empowerment, green infrastructure, and long-term regional growth.",
    image: EyeslImg2,
    images: [EyeslImg2, EyeslImg1],
    premium: false,
    category: "Healthcare",
    author: "The Pride Times Global Affairs Desk",
    readTime: "8 min read",
    content: `
Long-term economic resilience depends on local capability, youth training, and sustainable environmental stewardship.

This issue profiles community-led initiatives transforming regional education and clean development programs.
`,
  },
  
];

/* =========================================================
   PREMIUM CONTENT
   ========================================================= */

const premiumContent = [
  {
    title:
      "The Full Jensen Huang Interview: 2 Hours with the Most Important CEO in Tech",
    duration: "2 hr read",
    type: "Interview",
    category: "Technology",
    badge: "INTERVIEW",
    image: ceoJensenHuang,
  },
  {
    title:
      "Pride Times Annual Investor Conference: Speaker Sessions",
    duration: "16 hrs",
    type: "Video",
    category: "Finance",
    badge: "CONFERENCE",
    image: AxisImg,
  },
  {
    title:
      "Deep Dive: India's Unicorn Ecosystem — 200 Startups Analyzed",
    duration: "90 min read",
    type: "Research",
    category: "India",
    badge: "RESEARCH",
    image: TribeImg,
  },
  {
    title:
      "Quarterly Market Analysis: Professional-Grade Data for Every Sector",
    duration: "45 min read",
    type: "Markets",
    category: "Finance",
    badge: "MARKET ANALYSIS",
    image: TribePayImg,
  },
];

/* =========================================================
   SPECIAL REPORTS
   ========================================================= */

const specialReports = [
  {
    title: "Global AI Readiness Index 2026",
    pages: 48,
    format: "PDF",
    category: "Technology",
    premium: true,
  },
  {
    title: "World's 100 Best-Managed Companies",
    pages: 72,
    format: "PDF",
    category: "Rankings",
    premium: false,
  },
  {
    title: "India Economic Outlook 2026–2030",
    pages: 56,
    format: "PDF",
    category: "Economy",
    premium: true,
  },
  {
    title: "Clean Energy Investment Report Q1 2026",
    pages: 34,
    format: "PDF",
    category: "Energy",
    premium: false,
  },
  {
    title: "Global Cybersecurity Threat Report 2026",
    pages: 61,
    format: "PDF",
    category: "Security",
    premium: true,
  },
];

/* Download file for each report: /public/reports/<slug>.pdf */
function reportFileUrl(title: string) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `/reports/${slug}.pdf`;
}

/* =========================================================
   MAGAZINE PAGE
   ========================================================= */

export function MagazinePage() {
  const { isSignedIn, user } = useAuth();

  const isPremium = user?.tier === "premium";

  const [selectedArticle, setSelectedArticle] =
    useState<any>(null);

  const [currentImage, setCurrentImage] = useState(0);

  const [zoom, setZoom] = useState(1);

  const [activeFilter, setActiveFilter] = useState("All Editions");

  const heroArticle = Articles[0];

  const openArticle = (article: any) => {
    setSelectedArticle(article);
    setCurrentImage(0);
    setZoom(1);
  };

  const filteredIssues =
    activeFilter === "All Editions"
      ? Articles
      : Articles.filter((issue) => issue.category === activeFilter);

  // Report download: fetches the pre-rendered PDF or dynamically generates it client-side.
  const downloadReport = async (title: string) => {
    const url = reportFileUrl(title);
    try {
      const response = await fetch(url, { method: "HEAD" });
      const type = response.headers.get("content-type") ?? "";
      if (response.ok && type.toLowerCase().includes("pdf")) {
        const link = document.createElement("a");
        link.href = url;
        link.download = url.split("/").pop() ?? "report.pdf";
        document.body.appendChild(link);
        link.click();
        link.remove();
        return;
      }
    } catch {
      // Fall through to instant client-side PDF generation
    }
    // Fallback: generates publication-grade PDF briefing on the fly
    downloadExecutiveReport(title);
  };

  // "View All Editions": show every edition and bring the list into view.
  const showAllEditions = () => {
    setActiveFilter("All Editions");
    document
      .getElementById("all-editions")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  { /*const [carouselIndex, setCarouselIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3); 

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth >= 1024) setVisibleCount(3);
      else if (window.innerWidth >= 640) setVisibleCount(2);
      else setVisibleCount(1);
    };
    updateCount();
    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  useEffect(() => {
    setIsTransitioning(false);
    setCarouselIndex(0);
  }, [activeFilter]);

  useEffect(() => {
    if (isCarouselPaused || filteredIssues.length <= visibleCount) return;
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setCarouselIndex((prev) =>
        prev >= filteredIssues.length ? 0 : prev + 1
      );
    }, 2800);
    return () => clearInterval(timer);
  }, [isCarouselPaused, filteredIssues.length, visibleCount]); */}

        useEffect(() => { 
    if (!selectedArticle) return;
    const y = window.scrollY;
    const b = document.body.style;
    const prev = { position: b.position, top: b.top, width: b.width, overflow: b.overflow };
    b.position = "fixed";
    b.top = `-${y}px`;
    b.width = "100%";
    b.overflow = "hidden";
    return () => {
      b.position = prev.position;
      b.top = prev.top;
      b.width = prev.width;
      b.overflow = prev.overflow;
      window.scrollTo(0, y);
    };
  }, [selectedArticle]);

 {/* const carouselTrack =
    filteredIssues.length > visibleCount
      ? [...filteredIssues, ...filteredIssues.slice(0, visibleCount)]
      : filteredIssues;
   

  const handleCarouselTransitionEnd = () => {
    if (carouselIndex >= filteredIssues.length) {
      setIsTransitioning(false);
      setCarouselIndex(0);
    }
  };*/}

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-8 sm:px-6 lg:px-10">

      {/* =====================================================
          MAGAZINE HEADER (EDITORIAL STYLE)
         ===================================================== */}

      <div className="mb-8 border-b-2 border-black pb-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-[#ED1C24]"></span>
              <span className="text-[11px] font-sans font-bold uppercase tracking-[0.25em] text-[#ED1C24]">
                The Pride Times • Global Edition
              </span>
            </div>

            <h1 className="mt-1.5 font-serif text-3xl font-bold tracking-tight text-gray-900 md:text-5xl">
              Magazine &amp; Special Reports
            </h1>

            <p className="mt-2 text-xs font-sans text-gray-600 md:text-sm max-w-2xl leading-relaxed">
              Authoritative intelligence, flagship investigative reports, and in-depth executive interviews spanning global markets, emerging technology, and economic transformation.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              document
                .getElementById("all-editions")
                ?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
            className="group flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-black transition-colors hover:text-[#ED1C24] cursor-pointer"
          >
            <span>Explore Archive</span>
            <ArrowRight size={13} className="text-[#ED1C24] transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>


      <section className="mb-10">

        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-[#ED1C24] px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white">
              Cover Story
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-700">
              {heroArticle.editionLabel}
            </span>
          </div>

          <span className="hidden text-[11px] font-semibold uppercase tracking-widest text-gray-500 sm:block">
            Volume 14 • Global Edition
          </span>
        </div>

        {/* Hero Magazine Card */}
        <div className="overflow-hidden border border-zinc-900 bg-[#090a0b] text-white shadow-xl">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">

            {/* Left: Magazine Cover */}
            <div className="flex items-center justify-center p-6 sm:p-8 lg:col-span-5 lg:p-10 bg-[#000000]">
              <div
                onClick={() => openArticle(heroArticle)}
                className="group relative aspect-[3/4] w-full max-w-[320px] cursor-pointer overflow-hidden border border-zinc-700/80 shadow-[0_25px_60px_rgba(0,0,0,0.95)] ring-1 ring-white/10 transition-transform duration-500 ease-out hover:scale-105"
              >
                <ImageWithFallback
                  src={heroArticle.image}
                  alt={heroArticle.headline}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Right: Issue Details */}
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-12">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.25em] text-[#ED1C24]">
                IN-DEPTH COVERAGE
              </p>

              <h2 className="font-serif text-3xl font-bold leading-[1.12] text-white md:text-5xl">
                Entrepreneur | Business Growth & Technology Strategist
              </h2>

              <p className="mt-3 font-serif text-base italic text-gray-300 md:text-xl">
                Faiz Anwer - Founder, Techno Brainz | Co-Founder, Founder Yatra
             </p>

              <p className="mt-4 text-xs font-sans leading-relaxed text-gray-400 md:text-sm border-t border-zinc-800 pt-4">
               For Faiz Anwer, the future of business is not about choosing between marketing, technology or entrepreneurship. It is about understanding how all three work together to create meaningful growth.              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-gray-400">
                <span className="flex items-center gap-1.5 text-gray-300 font-medium">
                  <Clock size={13} className="text-[#ED1C24]" />
                  12 min read
                </span>
                <span>•</span>
                <span>The Pride Times Editorial Desk</span>
                <span>•</span>
                <span className="text-amber-400 font-semibold">Special Edition</span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openArticle(heroArticle)}
                  className="flex items-center gap-2 bg-[#ED1C24] px-7 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-colors hover:bg-red-700 cursor-pointer"
                >
                  Read Digital Edition
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* 3 Highlight Cards */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="flex items-start gap-3.5 border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded bg-zinc-100 text-black">
              <Compass size={18} />
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900">Global Markets</h3>
              <p className="mt-1 text-xs text-gray-600">
                In-depth sector analysis and macro perspectives across 40+ countries.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded bg-zinc-100 text-black">
              <Users size={18} />
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900">Executive Access</h3>
              <p className="mt-1 text-xs text-gray-600">
                Uncompromising discussions with CEOs, founders, and economic policymakers.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded bg-zinc-100 text-black">
              <TrendingUp size={18} />
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900">Predictive Intelligence</h3>
              <p className="mt-1 text-xs text-gray-600">
                Forecasts on semiconductors, clean energy, and applied agentic workflows.
              </p>
            </div>
          </div>
        </div>

      </section>

      {/* =====================================================
          2. ALL EDITIONS — LEFT AD CARD + RIGHT SLIDING CAROUSEL
         ===================================================== */}

      <section id="all-editions" className="mb-14 scroll-mt-24">

        <div className="mb-4 flex items-center justify-between border-b-2 border-black pb-2">
          <div className="flex items-center gap-2">
            <BookOpen size={16} className="text-gray-700" />
            <h2 className="font-serif text-2xl font-normal text-gray-900 md:text-3xl">
              All Editions
            </h2>
          </div>

          <div className="flex items-center gap-3">
             { /*{filteredIssues.length > visibleCount && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Previous magazine editions"
                  onClick={() => {
                    setIsTransitioning(true);
                    setCarouselIndex((prev) =>
                      prev <= 0 ? filteredIssues.length - 1 : prev - 1
                    );
                  }}
                  className="flex h-7 w-7 items-center justify-center border border-gray-300 bg-white text-gray-700 transition-colors hover:border-black hover:text-black cursor-pointer"
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  type="button"
                  aria-label="Next magazine editions"
                  onClick={() => {
                    setIsTransitioning(true);
                    setCarouselIndex((prev) =>
                      prev >= filteredIssues.length ? 0 : prev + 1
                    );
                  }}
                  className="flex h-7 w-7 items-center justify-center border border-gray-300 bg-white text-gray-700 transition-colors hover:border-black hover:text-black cursor-pointer"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            )} */}

            <button
              type="button"
              onClick={showAllEditions}
              className="group flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-red-600 transition-colors hover:text-red-700 cursor-pointer"
            >
              <span>View All Editions</span>
              <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        <p className="mb-5 max-w-3xl text-sm text-gray-600 md:text-base">
          Explore our magazine archive featuring business, technology, healthcare, manufacturing, leadership and more.
        </p>

        {/* Filter Row */}
        <div className="mb-7 flex flex-wrap items-center gap-2.5">
          {["All Editions", "Business", "Technology", "Healthcare", "Leadership"].map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                  isActive
                    ? "bg-black text-white shadow-sm"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* 1 Dedicated Sponsored Ad Card (Left) + 3 Smoothly Sliding Covers (Right) */}
        
          {/* Left Dedicated Ad Card 
          <Link
            to="/advertise"
            className="group relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-[2px] border border-zinc-800 bg-[#0b1220] p-6 text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <ImageWithFallback
              src={ptGlobalMarkets}
              alt="Advertise in The Pride Times"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1220] via-[#0b1220]/75 to-[#0b1220]/60" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">
                The Pride Times
              </span>
              <span className="rounded-[2px] border border-white/20 bg-black/60 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-200">
                Sponsored Ad
              </span>
            </div>

            <div className="relative z-10 my-auto py-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-red-400">
                Executive Spotlight
              </p>
              <h3 className="mt-2 font-serif text-2xl font-bold leading-snug text-white xl:text-[26px]">
                Put Your Brand on Our Global Cover
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-300">
                Reach 2M+ CEOs, institutional investors, and global decision-makers across print and digital editions.
              </p>
            </div>

            <div className="relative z-10">
              <span className="inline-flex w-full items-center justify-center gap-1.5 bg-[#b91c1c] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors group-hover:bg-red-700 sm:text-sm">
                <span>Book Ad Placement</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link> */}

          {/* Right 3-Card Smooth Horizontal Sliding Track 
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:items-stretch">
          <div
            className="overflow-hidden lg:col-span-3"
            onMouseEnter={() => setIsCarouselPaused(true)}
            onMouseLeave={() => setIsCarouselPaused(false)}
          >
            <div className="-mx-3 overflow-hidden">
              <div
                onTransitionEnd={handleCarouselTransitionEnd}
                className="flex"
                style={{
                  width: `${(carouselTrack.length / visibleCount) * 100}%`,
                  transform: `translateX(-${(carouselIndex / carouselTrack.length) * 100}%)`,
                  transition: isTransitioning
                    ? "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)"
                    : "none",
                }}
              >
                {carouselTrack.map((issue, idx) => (
                  <div
                    key={`${issue.id}-${idx}`}
                    className="flex-shrink-0 px-2"
                    style={{ width: `${100 / carouselTrack.length}%` }}
                  >
                    <div
                      onClick={() => openArticle(issue)}
                      title={issue.headline}
                      className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-[2px] bg-zinc-950 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      <ImageWithFallback
                        src={issue.image}
                        alt={issue.headline}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div> */}
        {/* Magazine Grid */}
<div className="grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
  {filteredIssues.map((issue) => (
    <div
      key={issue.id}
      onClick={() => openArticle(issue)}
      title={issue.headline}
      className="group cursor-pointer overflow-hidden bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="aspect-[3/4] w-full overflow-hidden bg-zinc-950">
        <ImageWithFallback
          src={issue.image}
          alt={issue.headline}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex h-12 items-center justify-center border-b-2 border-[#ED1C24] bg-[#e6e6e6]">
        <span className="text-xs font-bold text-gray-900">{issue.month}</span>
      </div>
    </div>
  ))}
</div>

      </section>


      {/* =====================================================
          3. TOP EXECUTIVES (2-COLUMN EDITORIAL + LIST)
         ===================================================== */}

<section className="mb-14 grid grid-cols-1 border border-gray-200 lg:grid-cols-12">

  {/* LEFT story */}
  <div onClick={() => openArticle(Articles[0])} className="group cursor-pointer border-b border-gray-200 p-4 lg:col-span-4 lg:border-b-0 lg:border-r">
    <div className="overflow-hidden bg-gray-100">
      <ImageWithFallback src={Articles[0].image} alt={Articles[0].headline}
        className="aspect-[4/3] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]" />
    </div>
    <div className="mt-3"><Kicker>{Articles[0].category}</Kicker></div>
    <h2 className="mt-2 line-clamp-3 text-[26px] font-extrabold leading-[1.12] text-gray-950 group-hover:underline">
      {Articles[0].headline}
    </h2>
    <p className="mt-2 line-clamp-3 text-[14px] leading-[1.5] text-gray-600">{Articles[0].dek}</p>
  </div>

  {/* CENTRE story */}
  <div onClick={() => openArticle(Articles[1])} className="group cursor-pointer border-b border-gray-200 p-4 lg:col-span-4 lg:border-b-0 lg:border-r">
    <div className="overflow-hidden bg-gray-100">
      <ImageWithFallback src={Articles[1].image} alt={Articles[1].headline}
        className="aspect-[4/3] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]" />
    </div>
    <div className="mt-3"><Kicker>{Articles[1].category}</Kicker></div>
    <h2 className="mt-2 line-clamp-3 text-[24px] font-extrabold leading-[1.15] text-gray-950 group-hover:underline">
      {Articles[1].headline}
    </h2>
    <p className="mt-2 line-clamp-3 text-[14px] leading-[1.5] text-gray-600">{Articles[1].dek}</p>
  </div>

  {/* RIGHT: Latest */}
  <aside className="p-4 lg:col-span-4">
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-[20px] font-bold text-[#ED1C24]">Latest</h2>
      <span className="rounded-full bg-black px-3 py-1 text-[12px] font-bold text-white">All</span>
    </div>
    <ul className="divide-y divide-gray-200">
      {Articles.slice(0, 6).map((a) => (
        <li key={a.id}>
          <div onClick={() => openArticle(a)} className="group flex cursor-pointer items-start gap-3 py-2.5">
            <span className="w-16 shrink-0 pt-0.5 text-[11px] font-semibold text-[#ED1C24]">{a.month}</span>
            <span className="line-clamp-2 text-[14px] font-semibold leading-[1.3] text-gray-950 group-hover:underline">
              {a.headline}
            </span>
          </div>
        </li>
      ))}
    </ul>
  </aside>
</section>

      {/* <section className="mb-14 border-t border-gray-200 pt-8">
        <div className="mb-6">
          <span className="inline-block bg-[#b91c1c] px-5 py-1.5 text-[13px] font-bold tracking-wide text-white">
            Top Executives
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Lead Executive 
          <div className="lg:col-span-5">
            <h3 className="font-serif text-2xl font-bold leading-[1.25]  sm:text-[26px]">
              Azhak Abad | Founder &amp; CEO, Axis Elevate
            </h3>
            <p className="mt-2.5 text-xs font-medium text-gray-500">
              Featured Executive Profile &bull; Global Edition
            </p>
            <p className="mt-3.5 text-[15px] leading-[1.7] text-gray-700">
              Azhak Abad is leading Axis Elevate&apos;s push into enterprise AI
              digital growth, helping mid-market and global brands modernize
              their automation pipelines, customer acquisition, and executive
              decision systems.
            </p>
          </div>

          {/* Right 4 Stacked Story Rows 
          <div className="divide-y divide-gray-200 lg:col-span-7">
            {[
              {
                cat: "Leadership / Innovation",
                title: "Mahindra Unveils 26-Vehicle Roadmap, Vows 'Attack Mode' Growth",
                dek: "A bold multi-year electrification and SUV expansion plan across global markets.",
                img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80",
                path: "/business-news",
              },
              {
                cat: "Business / Digital Assets",
                title: "World Bank Cuts 2026 Global Growth Forecast to 2.5%",
                dek: "Trade friction and tighter capital conditions weigh on emerging-market momentum.",
                img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=400&q=80",
                path: "/markets",
              },
              {
                cat: "Business / Industry",
                title: "Global Aluminium Output at Risk Amid Petroleum Coke Shortage",
                dek: "Supply bottlenecks in industrial inputs threaten smelting margins across Asia and Europe.",
                img: "https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?auto=format&fit=crop&w=400&q=80",
                path: "/manufacturing",
              },
              {
                cat: "Business / Industry",
                title: "Aramco CEO Warns 1 Billion Barrels of Lost Oil Will Slow Recovery",
                dek: "Energy executives flag tight spare capacity as demand rebounds into 2027.",
                img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80",
                path: "/energy",
              },
            ].map((item) => (
              <Link
                key={item.title}
                to={item.path}
                className="group flex items-start justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
              >
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-medium text-gray-500">
                    {item.cat}
                  </span>
                  <h4 className="mt-1 line-clamp-2 font-serif text-[17px] font-bold leading-snug  group-hover:underline">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-gray-600">
                    {item.dek}
                  </p>
                </div>
                <div className="aspect-[16/10] w-[125px] shrink-0 overflow-hidden bg-gray-100 sm:w-[155px]">
                  <ImageWithFallback
                    src={item.img}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>  */}

      {/* =====================================================
          2C. LEADERS INSIGHTS (SPOTLIGHT SIDEBAR + GRID)
         ===================================================== */}
      <section className="mb-14">
        <div className="mb-6">
          <span className="inline-block bg-[#b91c1c] px-5 py-1.5 text-[13px] font-bold tracking-wide text-white">
            Leaders Insights
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Join the Spotlight Card */}
          <aside className="flex flex-col justify-between bg-[#fdf6ef] p-6 lg:col-span-3">
            <div>
              <div className="mx-auto aspect-[3/4] w-full max-w-[230px] overflow-hidden shadow-md">
                <ImageWithFallback
                  src={heroArticle.image}
                  alt={heroArticle.headline}
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="mt-5 font-serif text-[22px] font-bold leading-tight ">
                Join the Spotlight
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-gray-700">
                Become a part of a fast-growing digital &amp; media powerhouse.
                Share your brand story with a wide network of business owners
                and key decision-makers.
              </p>
            </div>

            <Link
              to="/advertise"
              className="mt-5 inline-block w-fit bg-[#b91c1c] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-red-800"
            >
              Book Now
            </Link>
          </aside>

          {/* Right: Feature Box + 4-Column Mini Cards */}
          <div className="space-y-6 lg:col-span-9">
            <Link
              to="/technology"
              className="group grid grid-cols-1 items-center gap-6 border border-[#b91c1c]/60 bg-white sm:grid-cols-12"
            >
              <div className="overflow-hidden bg-gray-900 sm:col-span-5">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80"
                  alt="Quantum Computing Breakthrough"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 sm:col-span-7 sm:pr-7">
                <span className="text-xs font-medium text-gray-500">
                  Success Stories &bull; Entrepreneurs
                </span>
                <h3 className="mt-1.5 font-serif text-[22px] font-bold leading-snug  group-hover:underline sm:text-[24px]">
                  German Startup Launches Room-Temperature Quantum Computers: A
                  Breakthrough in Accessible Quantum Technology
                </h3>
                <p className="mt-2.5 line-clamp-3 text-[14px] leading-relaxed text-gray-600">
                  A German deep-tech startup has made headlines with
                  room-temperature quantum systems, marking a major milestone
                  for commercial enterprise computing.
                </p>
              </div>
            </Link>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  cat: "Top Story / Success Stories",
                  title: "Bain Capital Sells Entire Kioxia Stake After 4,000% Surge",
                  img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=500&q=80",
                  path: "/mergers-acquisitions",
                },
                {
                  cat: "Technology / Business",
                  title: "Microsoft Cuts 4,800 Jobs, Plans to Slash 20% of Xbox Workforce",
                  img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=500&q=80",
                  path: "/technology",
                },
                {
                  cat: "Leadership / Innovation",
                  title: "Mahindra Unveils 26-Vehicle Roadmap, Vows 'Attack Mode' Growth",
                  img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=500&q=80",
                  path: "/business-news",
                },
                {
                  cat: "Business / Digital Assets",
                  title: "World Bank Cuts 2026 Global Growth Forecast to 2.5%",
                  img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=500&q=80",
                  path: "/markets",
                },
              ].map((card) => (
                <Link key={card.title} to={card.path} className="group block">
                  <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                    <ImageWithFallback
                      src={card.img}
                      alt={card.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <span className="mt-2.5 block text-[11px] font-medium text-gray-500">
                    {card.cat}
                  </span>
                  <h4 className="mt-1 line-clamp-3 font-serif text-[15px] font-bold leading-snug  group-hover:underline">
                    {card.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          BLOOMBERG SPONSORED EDITORIAL AD BREAK
         ===================================================== */}
      <PrideTimesAd variant="first" className="my-6" />

      {/* =====================================================
          3. PREMIUM EXCLUSIVE CONTENT
         ===================================================== */}

      <section className="mb-16">

        <div className="mb-4 flex items-center justify-between border-b-2 border-black pb-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 ring-1 ring-amber-300">
              <Crown size={14} className="text-amber-600" />
            </div>

            <h2 className="font-serif text-2xl font-normal text-gray-900 md:text-3xl">
              Premium Exclusive Content
            </h2>
          </div>

          <Link
            to={isSignedIn ? "/dashboard" : "/login"}
            className="group flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-red-600 transition-colors hover:text-red-700"
          >
            <span>View All Premium</span>
            <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <p className="mb-6 max-w-3xl text-xs text-gray-500 md:text-sm">
          Go beyond the headlines with exclusive interviews, research, conference sessions and market intelligence.
        </p>

        {/* 4 Equal-sized Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {premiumContent.map((content) => (
            <div
              key={content.title}
              className="group relative cursor-pointer overflow-hidden border border-zinc-800 bg-[#0c0d0e] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:border-zinc-700 hover:shadow-xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <ImageWithFallback
                  src={content.image}
                  alt={content.title}
                  className="h-full w-full object-cover opacity-85"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />

                {/* Content Category Badge */}
                <span className="absolute left-3 top-3 bg-amber-500 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-black">
                  {content.badge}
                </span>

                {/* Subtle Gold Lock Badge */}
                <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full border border-amber-400/50 bg-black/80 text-amber-400">
                  <Lock size={11} />
                </span>

                {/* Content Details */}
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="line-clamp-3 font-serif text-sm font-medium leading-snug text-white">
                    {content.title}
                  </h3>

                  <div className="mt-2 flex items-center gap-1.5 text-[11px] text-gray-300">
                    <Clock size={11} className="text-amber-400" />
                    <span>{content.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Unlock Premium Strip */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 border border-amber-300/60 bg-[#fff9ea] p-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
              <Crown size={16} />
            </div>

            <div>
              <h3 className="font-serif text-sm font-bold text-gray-900 md:text-base">
                Unlock Premium Intelligence
              </h3>

              <p className="text-xs text-gray-600">
                Access exclusive content, research, data and expert interviews.
              </p>
            </div>
          </div>

          <Link
            to={isSignedIn ? "/dashboard" : "/login"}
            className="flex flex-shrink-0 items-center gap-1.5 bg-amber-500 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-amber-600"
          >
            Start Free 30-Day Trial
            <ArrowRight size={13} />
          </Link>
        </div>

      </section>

      {/* =====================================================
          4. SPECIAL REPORTS & RESEARCH
         ===================================================== */}

      <section id="special-reports" className="mb-16 scroll-mt-24">

        <div className="mb-4 flex items-center justify-between border-b-2 border-black pb-2">
          <div className="flex items-center gap-2">
            <FileText size={16} className="text-gray-700" />
            <h2 className="font-serif text-2xl font-normal text-gray-900 md:text-3xl">
              Special Reports &amp; Research
            </h2>
          </div>

          <button
            type="button"
            onClick={() =>
              document
                .getElementById("special-reports")
                ?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
            className="group flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-red-600 transition-colors hover:text-red-700 cursor-pointer"
          >
            <span>View All Reports</span>
            <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <p className="mb-6 max-w-2xl text-xs text-gray-500 md:text-sm">
          Downloadable reports covering technology, markets, energy, cybersecurity and the global economy.
        </p>

        {/* 2-Column Document Rows */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {specialReports.map((report) => (
            <div
              key={report.title}
              className="group flex cursor-pointer items-center justify-between border border-gray-200 bg-white p-4 shadow-sm transition-all duration-200 hover:border-gray-400 hover:shadow-md"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded border border-red-200 bg-red-50 text-red-600">
                  <FileText size={18} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-900 transition-colors group-hover:text-red-600">
                    {report.title}
                  </h3>

                  <p className="mt-0.5 text-xs text-gray-500">
                    {report.pages} pages • {report.format} • {report.category}
                  </p>
                </div>
              </div>

              <div className="flex flex-shrink-0 items-center gap-3">
                {report.premium && (
                  <Crown size={15} className="text-amber-500" />
                )}

                <button
                  type="button"
                  aria-label={`Download ${report.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    downloadReport(report.title);
                  }}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-gray-400 transition-colors hover:bg-gray-100 hover:text-black"
                >
                  <Download size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* =====================================================
          BLOOMBERG FOOTER SPONSORED AD BREAK
         ===================================================== */}
      <PrideTimesAd variant="second" className="my-6" />

      {/* =====================================================
          5. PREMIUM SUBSCRIPTION BANNER
         ===================================================== */}

      {!isPremium && (

        <section className="relative mb-12 overflow-hidden border border-zinc-800 bg-[#0c0d0e] p-8 text-white md:p-12">

          {/* Subtle Globe Texture on Right */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-25 md:w-1/2">
            <ImageWithFallback
              src={ptGlobalMarkets}
              alt="Global Markets"
              className="h-full w-full object-cover object-right"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0c0d0e] via-[#0c0d0e]/60 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto max-w-2xl text-center">

            <div className="mb-2 flex items-center justify-center gap-1.5 text-amber-400">
              <Crown size={16} />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em]">
                Premium Membership
              </span>
            </div>

            <h2 className="font-serif text-2xl font-normal text-white md:text-3xl">
              Unlock the Complete Pride Times Experience
            </h2>

            {/* Feature Row */}
            <div className="my-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-gray-300">
              <span className="flex items-center gap-1.5">
                <Crown size={13} className="text-amber-400" />
                Premium Interviews
              </span>

              <span className="flex items-center gap-1.5">
                <FileText size={13} className="text-amber-400" />
                Exclusive Research
              </span>

              <span className="flex items-center gap-1.5">
                <Users size={13} className="text-amber-400" />
                Conference Access
              </span>

              <span className="flex items-center gap-1.5">
                <Sparkles size={13} className="text-amber-400" />
                Subscriber Newsletters
              </span>
            </div>

            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to={isSignedIn ? "/dashboard" : "/login"}
                className="bg-red-600 px-8 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700"
              >
                Start Free 30-Day Trial
              </Link>

              <Link
                to="/premium"
                className="border border-zinc-600 px-8 py-3 text-sm font-semibold text-white transition-colors hover:border-zinc-400 hover:bg-white/5"
              >
                Compare Plans
              </Link>
            </div>

          </div>

        </section>

      )}


      {/* =====================================================
          ARTICLE MODAL
         ===================================================== */}

           {selectedArticle && createPortal(

        <div className="fixed inset-0 z-[9999] overflow-y-auto overflow-x-hidden overscroll-contain bg-black/70">

          <div className="relative mx-auto min-h-screen max-w-5xl bg-white">

            {/* CLOSE */}

            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow transition-colors hover:bg-gray-100"
              aria-label="Close article"
            >
              <X size={18} />
            </button>

            {/* =================================================
                IMAGE VIEWER
               ================================================= */}

                       <div className="relative bg-black">
  <img
    src={
      Array.isArray(selectedArticle.images)
        ? selectedArticle.images[currentImage]
        : selectedArticle.image
    }
    alt={selectedArticle.headline}
    className="mx-auto block h-auto max-h-[85vh] w-full object-contain"
  />
              {/* IMAGE NAVIGATION */}

              {selectedArticle.images &&
                selectedArticle.images.length > 1 && (
                  <>
                    <button
                      onClick={() => {
                        setCurrentImage((previous) =>
                          previous === 0
                            ? selectedArticle.images.length - 1
                            : previous - 1
                        );

                        setZoom(1);
                      }}
                      className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-2xl shadow-lg transition-colors hover:bg-gray-100"
                    >
                      ←
                    </button>

                    <button
                      onClick={() => {
                        setCurrentImage((previous) =>
                          previous ===
                          selectedArticle.images.length - 1
                            ? 0
                            : previous + 1
                        );

                        setZoom(1);
                      }}
                      className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-2xl shadow-lg transition-colors hover:bg-gray-100"
                    >
                      →
                    </button>
                  </>
                )}

            </div>

            {/* =================================================
                ARTICLE CONTENT
               ================================================= */}
<div className="px-5 py-10 md:px-16 md:py-14">
  <article className="mx-auto max-w-[680px]">

    <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-[#ED1C24]">
      {selectedArticle.category}
    </p>

    <h1 className="mt-3 font-sans text-[34px] font-extrabold leading-[1.08] tracking-tight text-black md:text-[48px]">
      {selectedArticle.headline}
    </h1>

    {selectedArticle.dek && (
      <p className="mt-4 font-sans text-[19px] font-medium leading-snug text-gray-600 md:text-[22px]">
        {selectedArticle.dek}
      </p>
    )}

    <div className="mt-6 flex flex-wrap items-center gap-2 border-t-[3px] border-black pt-3 text-[12px] font-bold uppercase tracking-wider text-gray-500">
      <span className="text-black">{selectedArticle.author}</span>
      <span>•</span>
      <span>{selectedArticle.month}</span>
    </div>

    {selectedArticle.content && (
      <div className="mt-8">
        {selectedArticle.content
          .split("\n")
          .map((line: string) => line.trim())
          .filter(Boolean)
          .map((line: string, i: number) => {
            const isHeading =
              line === line.toUpperCase() && /[A-Z]/.test(line) && line.length < 60;
            const isQuote = line.startsWith('"');

            if (isHeading)
              return (
                <h2 key={i} className="mb-3 mt-10 font-sans text-[24px] font-extrabold leading-tight tracking-tight text-black">
                  {line}
                </h2>
              );

            if (isQuote)
              return (
                <blockquote key={i} className="my-8 border-l-[4px] border-black pl-5 font-sans text-[24px] font-bold leading-snug tracking-tight text-black">
                  {line}
                </blockquote>
              );

            return (
              <p key={i} className="mb-5 font-serif text-[19px] leading-[1.7] text-[#1a1a1a] md:text-[20px]">
                {line}
              </p>
            );
          })}
      </div>
    )}
  </article>
</div>

          </div>

               </div>,
        document.body
      )}

    </div>
  );
}
function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <span className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#ED1C24]">
      {children}
    </span>
  );
}
export default MagazinePage;
