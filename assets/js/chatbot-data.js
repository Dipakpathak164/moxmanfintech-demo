/**
 * Moxman Assistant — Editable Knowledge Base & Quick Replies
 * All facts below reflect only information published on the Moxman Fintech website.
 * Keep responses accurate and avoid adding unverified prices, coverage terms, or SLA promises.
 */
(function (global) {
    'use strict';

    global.MOXMAN_CHATBOT_DATA = {
        assistantName: 'Moxman Assistant',
        nudgeText: 'Need help?',
        welcomeMessage:
            'Hi! I am Moxman Assistant. Ask me about our group insurance plans, healthcare & wellness programs, claims support, or how to get in touch with our team.',
        quickReplies: [
            { label: 'Group Health', query: 'Tell me about Group Health Insurance' },
            { label: 'Personal Accident', query: 'Tell me about Group Personal Accident Insurance' },
            { label: 'Term Life', query: 'Tell me about Group Term Life Insurance' },
            { label: 'Super Top-up', query: 'Tell me about Health Super Top-up' },
            { label: 'Talk to us', query: 'How can I talk to your team or request a quote?' }
        ],
        contacts: {
            quoteSlug: 'get-quote',
            quoteLabel: 'Request a Quote',
            whatsappUrl:
                'https://wa.me/918838009898?text=Hello%20Moxman%20Fintech%2C%20I%27d%20like%20to%20know%20more%20about%20your%20employee%20benefits%20and%20insurance%20solutions%20for%20my%20organisation.',
            whatsappLabel: 'Chat on WhatsApp',
            phoneDisplay: '+91 88380 09898',
            email: 'help@moxmanfintech.com'
        },
        fallback: {
            reply:
                "I couldn't find an exact answer to that from the information on our website. Please reach out to our team on WhatsApp or via our contact form and an advisor will help you directly.",
            showContacts: true
        },
        intents: [
            {
                id: 'greeting',
                keywords: ['hi', 'hello', 'hey', 'namaste', 'good morning', 'good afternoon', 'good evening'],
                phrases: ['how are you', 'who are you'],
                reply:
                    'Hello! I can help you explore Moxman Fintech employee benefit plans—Group Health Insurance, Group Personal Accident, Group Term Life, Health Super Top-up, and Healthcare & Wellness—or connect you with our team.'
            },
            {
                id: 'group-health-premium',
                keywords: ['premium', 'price', 'cost', 'pricing', 'estimate', 'calculator', 'how much'],
                phrases: ['group health insurance premium', 'health insurance cost'],
                reply:
                    'Group Health Insurance pricing depends on team size, employee demographics, family scope, and chosen sum insured tiers (such as ₹3 Lakh to ₹25 Lakh+, depending on plan configuration). You can explore our Group Health Insurance Premium guide or request a tailored quote from our team.',
                pageSlug: 'group-health-insurance-premium',
                ctaLabel: 'View Group Health Premium Guide'
            },
            {
                id: 'group-health',
                keywords: ['ghi', 'group health', 'mediclaim', 'family cover', 'parents', 'maternity', 'e-card', 'ecard'],
                phrases: ['group health insurance', 'health insurance', 'pre-existing', 'waiting period'],
                reply:
                    'Our Group Health Insurance offers a single company-managed master policy covering employees and their families—including spouses, children, parents, in-laws, and LGBTQ+ partners depending on plan configuration—with access to 9,500+ cashless network hospitals, digital health e-cards, paperless onboarding, flexible cover tiers, and day-one pre-existing cover options.',
                pageSlug: 'group-health-insurance',
                ctaLabel: 'Explore Group Health Insurance'
            },
            {
                id: 'personal-accident',
                keywords: ['accident', 'gpa', 'disability', 'ttd', 'injury'],
                phrases: ['personal accident', 'group personal accident', 'accidental death', 'temporary total disability'],
                reply:
                    'Group Personal Accident Insurance provides 24x7 worldwide financial protection against accidental death, permanent total or partial disability, and temporary total disability (TTD) weekly cash benefits (for example, typically 1% of Sum Insured per week for up to 100 weeks, subject to policy terms).',
                pageSlug: 'group-personal-accident-insurance',
                ctaLabel: 'Explore Group Personal Accident'
            },
            {
                id: 'term-life',
                keywords: ['term life', 'gtl', 'gtli', 'life cover', 'life insurance', 'nominee', 'rider', 'riders'],
                phrases: ['group term life', 'term life insurance', 'critical illness'],
                reply:
                    'Group Term Life Insurance delivers employer-sponsored master life protection for employees’ families, with flat, role-graded, or salary-linked sum assured options and optional riders such as accidental death, critical illness, permanent total disability, and terminal illness acceleration (subject to insurer terms).',
                pageSlug: 'group-term-life-insurance',
                ctaLabel: 'Explore Group Term Life'
            },
            {
                id: 'super-top-up',
                keywords: ['top-up', 'topup', 'top up', 'deductible', 'portability', 'portable'],
                phrases: ['super top-up', 'super top up', 'health super top'],
                reply:
                    'Health Super Top-up adds extra medical protection (from ₹20 Lakhs up to ₹1 Crore) above a base health policy once an annual aggregate deductible is crossed, and remains portable even if an employee switches jobs.',
                pageSlug: 'health-super-top-up',
                ctaLabel: 'Explore Health Super Top-up'
            },
            {
                id: 'claims-admin',
                keywords: ['claim', 'claims', 'cashless', 'reimbursement', 'hospital', 'hospitals', 'hr', 'dashboard', 'roster', 'size', 'employees', 'startup', 'startups'],
                phrases: ['how do claims work', 'minimum employees', 'team size'],
                reply:
                    'Moxman Fintech provides a dedicated claims desk for cashless pre-authorisation coordination across 9,500+ network hospitals, quick 3-minute digital reimbursement uploads for non-network hospitals, and an HR admin dashboard with automated roster sync and digital e-cards. Plans support growing teams (typically starting around 5–7 employees, subject to insurer minimums) up to large enterprises.',
                pageSlug: 'group-health-insurance',
                ctaLabel: 'See Plans & Claims Support'
            },
            {
                id: 'wellness',
                keywords: ['wellness', 'telehealth', 'doctor', 'checkup', 'preventive', 'mental', 'counseling', 'counselling', 'healthcare'],
                phrases: ['healthcare and wellness', 'healthcare & wellness', 'annual checkup', 'mental health'],
                reply:
                    'Our Healthcare & Wellness suite brings everyday wellbeing into one place—including care programs, on-demand telehealth consultations, annual preventive health checkups, and confidential 1-on-1 mental health counseling.',
                pageSlug: '',
                ctaLabel: 'View on Home Page'
            },
            {
                id: 'about',
                keywords: ['about', 'moxman', 'company', 'mission', 'who', 'team'],
                phrases: ['about us', 'about moxman', 'what is moxman'],
                reply:
                    'Moxman Fintech helps Indian employers deliver group insurance, employee benefits, dedicated claims support, and wellness in one unified experience built around real care and clarity.',
                pageSlug: 'about-us',
                ctaLabel: 'Read About Us'
            },
            {
                id: 'contact',
                keywords: ['talk', 'contact', 'quote', 'demo', 'call', 'phone', 'whatsapp', 'advisor', 'sales', 'support', 'help'],
                phrases: ['talk to us', 'request a quote', 'get quote', 'get in touch'],
                reply:
                    'You can connect directly with our employee benefits team via our Get a Quote page, message us on WhatsApp, email help@moxmanfintech.com, or call +91 88380 09898.',
                showContacts: true
            }
        ]
    };
})(window);

