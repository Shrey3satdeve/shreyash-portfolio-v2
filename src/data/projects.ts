// Text-only on purpose: vite.config.ts imports this file to pre-render each case study's SEO tags.
// Images live in projectImages.ts.
export interface Project {
    slug: string;
    title: string;
    role: string;
    year: string;
    repo: string;
    tagline: string;
    /** used for <meta name="description"> on the case-study page */
    summary: string;
    problem: string;
    built: string[];
    stack: string[];
    outcome: string;
}

/* Facts below come from the projects' own repositories. Keep them factual: no invented metrics. */
export const projects: Project[] = [
    {
        slug: 'medz',
        title: 'Medz ecosystem',
        role: 'CTO',
        year: '2024',
        repo: 'https://github.com/Shrey3satdeve/Medz',
        tagline: 'One platform for lab tests, medicines and pet care.',
        summary: 'Case study: Medz, a healthcare platform for booking lab tests with home sample collection, ordering medicines and buying pet care products, led by Shreyash Satadeve as CTO.',
        problem: 'Booking a lab test, ordering medicines and buying pet care products usually means three different apps and three different logins. Medz set out to put all three healthcare needs behind one account.',
        built: [
            'Lab testing flow: browse tests, book home sample collection and receive digital reports',
            'Pharmacy ordering with prescription upload for prescription and OTC medicines',
            'PetCare store for pet food, veterinary medicines and accessories',
            'Sign-in with email and password, phone OTP and Google',
            'Companion user and delivery apps for the wider Medz ecosystem',
        ],
        stack: ['HTML, CSS & JavaScript', 'REST auth API (email, OTP, Google)', 'Vercel'],
        outcome: 'A single, consistent healthcare web platform with separate user and delivery apps, built and led end to end as CTO.',
    },
    {
        slug: 'greyadz',
        title: 'GreyAdz',
        role: 'App Developer',
        year: '2023',
        repo: 'https://github.com/Shrey3satdeve/GREYADS',
        tagline: 'Event discovery and ticketing with a velvet-rope feel.',
        summary: 'Case study: GreyAdz, a full-stack React Native event ticketing app with Razorpay payments, QR tickets, push notifications, an admin dashboard and a staff QR scanner.',
        problem: 'Exclusive events need more than a ticket link: secure payments, tickets that cannot be faked, and a fast way for staff at the door to check them.',
        built: [
            'Event discovery with a cinematic dark-mode UI and wishlist',
            'Ticket booking with real-time seat inventory locking',
            'Verified end-to-end Razorpay payments (INR)',
            'QR-code digital tickets and an in-app camera scanner for staff with scan history',
            'Admin dashboard to create events, manage users and roles, and see bookings',
            'Push notifications for booking confirmations and event broadcasts',
        ],
        stack: ['React Native + Expo', 'Expo Router', 'Firebase Auth, Firestore & Cloud Functions', 'Razorpay', 'FCM', 'Playwright E2E tests'],
        outcome: 'A complete ticketing product with three roles (guest, admin, door staff) in one mobile app, plus a web build.',
    },
    {
        slug: 'skillify',
        title: 'Skillify',
        role: 'Web Developer',
        year: '2023',
        repo: 'https://github.com/Shrey3satdeve/skillify',
        tagline: 'A learning and career platform for students.',
        summary: 'Case study: Skillify (Inkillify), a student learning and career platform website with resources, mentor guidance, careers and course listings, built by Shreyash Satadeve.',
        problem: 'Students waste time hunting for trustworthy learning resources and guidance across dozens of sites. Skillify (branded Inkillify) gathers resources, mentoring and career help in one place.',
        built: [
            'Landing experience that explains the value in seconds',
            'Resources section with course and product cards',
            'Face-to-face mentor guidance and careers sections',
            'Student reviews and trust section',
            'Responsive layout with custom illustrations',
        ],
        stack: ['HTML', 'CSS', 'JavaScript'],
        outcome: 'A clean, responsive marketing site for an education product, ready to grow into a full platform.',
    },
];

export const findProject = (slug: string) => projects.find((p) => p.slug === slug);
