import img1 from "../../public/assets/1.webp";
import img2 from "../../public/assets/2.webp";
import img3 from "../../public/assets/3.webp";
import img4 from "../../public/assets/4.webp";
import img5 from "../../public/assets/5.webp";
import img6 from "../../public/assets/6.webp";
import imgUser from "../../public/assets/user.webp";

export const faqs = {
  general: [
    {
      question: 'What is "Personal lawyer" service by Medence?',
      answer:
        "Medence's Personal Lawyer service offers you access to a dedicated lawyer for legal advice and support. This lawyer will assist with a wide range of legal concerns, guiding you through legal processes and offering solutions based on your needs.",
    },
    {
      question: 'Can I avail the lawyer service after the trouble arises and not before?',
      answer:
        "While we specialise in providing before-the-event legal services to increase affordability, you can also avail the lawyer service after the event too. But in such cases the fees for litigation is higher and vary based on lawyers' charges.",
    },
  ],

  plan: [
    {
      question: 'What are included and excluded in the plan?',
      answer:
        "The plan includes access to legal advice, consultations, drafting, and representing the case in court that are within the scope of your chosen plan.",
    },
    {
      question: 'What are the different type plans?',
      answer:
        "We have multiple plans for different users based on their needs. Please refer to Legal plans section.",
    },
    {
      question: 'Can I take more than one plans?',
      answer: 'Yes, you can take more than one plan at any given time.',
    },
    {
      question: 'Does the plan also include my family members?',
      answer:
        'The plans are designed for individuals. However, you can avail a discounted rate for your spouse, which also covers children under 18 years.',
    },
    {
      question: 'Why is the plan pricing so affordable while lawyers outside charge so high?',
      answer:
        'Medence provides affordable pricing by leveraging a scalable and aggregation model that enables us to offer legal services at a lower cost while maintaining high-quality expertise. Our focus is on providing value to customers without the high overhead costs associated with traditional law firms',
    },
    {
      question: 'Can I upgrade and downgrade my plan later?',
      answer:
        'Yes, you can upgrade or downgrade your plan as per your needs. Simply contact our support team, and we will assist you with the changes.',
    },
    {
      question: 'Is there any refund if I don’t like the plan?',
      answer:
        'We strive to provide you with the best service, but if you are dissatisfied, we offer a refund policy within a specified period after your purchase.',
    },
  ],

  lawyer: [
    {
      question: 'Does the personal lawyer handle cases in court or only offer legal advice?',
      answer:
        'Your personal lawyer provides legal advice and represents you in court.',
    },
    {
      question: 'Is my personal lawyer part of your in-house team?',
      answer:
        'Your personal lawyer is part of Medence’s external partners and not part of the in-house legal pool.',
    },
    {
      question: 'What if I don’t like my personal lawyer?',
      answer:
        'If you are not satisfied with your personal lawyer, you can request a change. We assure to work with you to find a better match for your needs.',
    },
    {
      question: 'How to reach my personal lawyer?',
      answer:
        'You can contact your personal lawyer directly via phone, email, or through the Medence platform. We ensure easy and accessible communication for all your legal concerns.',
    },
    {
      question: 'Can I contact my personal lawyer on an emergency basis?',
      answer:
        'Yes, you can reach your personal lawyer for urgent matters. However, please note that response times may vary depending on the severity of the situation.',
    },
    {
      question: 'On what basis is my personal lawyer assigned to me?',
      answer:
        'Your personal lawyer is assigned based on your specific needs, the complexity of the potential legal issue, the expertise required, and your geographical area. We aim to match you with the most qualified lawyer for your situation.',
    },
  ],

  billing:[{
      question:
        'Do I have to pay additional money when I utilize my personal lawyer services during the plan period?',
      answer:
        'No, there is no additional money involved in utilizing the services of your personal lawyer in your chosen plan.',
    },],
  

  others: [
    {
      question: 'Is my information safe and confidential with Medence?',
      answer:
        'Yes, your information is secure and treated with the utmost confidentiality. We adhere to strict privacy policies to ensure that your legal matters and personal data are protected.',
    },
    {
      question: 'What is the process if I have a legal problem?',
      answer:
        'If you have a legal problem, simply reach out to your assigned personal lawyer. Your lawyer will guide you through the next steps and provide advice or assistance as needed.',
    },
    {
      question: 'What if I shift my residential location during the purchase of the plan?',
      answer:
        'If you move to a new location, you can continue using your Medence services. However, please notify us, as we may recommend adjustments to your legal team based on the new jurisdiction or laws relevant to your new location.',
    },
  ],
};

export const howItWorks = [
  {
    id: 1,
    title: "1. Call Our Executive",
    description:
      "Connect with our team to discuss your legal needs and clear all the questions you have right away.",
    icon: (
      <path d="M493.4 24.6l-104-24c-11.3-2.6-22.9 3.3-27.5 13.9l-48 112c-4.2 9.8-1.4 21.3 6.9 28l60.6 49.6c-36 76.7-98.9 140.5-177.2 177.2l-49.6-60.6c-6.8-8.3-18.2-11.1-28-6.9l-112 48C3.9 366.5-2 378.1.6 389.4l24 104C27.1 504.2 36.7 512 48 512c256.1 0 464-207.5 464-464 0-11.2-7.7-20.9-18.6-23.4z"></path>
    ),
    flip: true, // 👈 to mirror this SVG
  },
  {
    id: 2,
    title: "2. Discovery",
    description:
      "Choose the right plan from our options — custom tailored to match your unique budget & legal needs.",
    icon: (
      <path d="M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm95.8 32.6L272 480l-32-136 32-56h-96l32 56-32 136-47.8-191.4C56.9 292 0 350.3 0 422.4V464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-41.6c0-72.1-56.9-130.4-128.2-133.8z"></path>
    ),
  },
  {
    id: 3,
    title: "3. Personal Lawyer",
    description:
      "Congratulations! You now have a dedicated personal lawyer for all your legal matters and needs.",
    icon: (
      <path d="M504.971 199.362l-22.627-22.627c-9.373-9.373-24.569-9.373-33.941 0l-5.657 5.657L329.608 69.255l5.657-5.657c9.373-9.373 9.373-24.569 0-33.941L312.638 7.029c-9.373-9.373-24.569-9.373-33.941 0L154.246 131.48c-9.373 9.373-9.373 24.569 0 33.941l22.627 22.627c9.373 9.373 24.569 9.373 33.941 0l5.657-5.657 39.598 39.598-81.04 81.04-5.657-5.657c-12.497-12.497-32.758-12.497-45.255 0L9.373 412.118c-12.497 12.497-12.497 32.758 0 45.255l45.255 45.255c12.497 12.497 32.758 12.497 45.255 0l114.745-114.745c12.497-12.497 12.497-32.758 0-45.255l-5.657-5.657 81.04-81.04 39.598 39.598-5.657 5.657c-9.373 9.373-9.373 24.569 0 33.941l22.627 22.627c9.373 9.373 24.569 9.373 33.941 0l124.451-124.451c9.372-9.372 9.372-24.568 0-33.941z"></path>
    ),
  },
  {
    id: 4,
    title: "4. Legal Assistance",
    description:
      "Call or meet your lawyer anytime for advice or complete legal defence — always by your side.",
    icon: (
      <path d="M320 336c0 8.84-7.16 16-16 16h-96c-8.84 0-16-7.16-16-16v-48H0v144c0 25.6 22.4 48 48 48h416c25.6 0 48-22.4 48-48V288H320v48zm144-208h-80V80c0-25.6-22.4-48-48-48H176c-25.6 0-48 22.4-48 48v48H48c-25.6 0-48 22.4-48 48v80h512v-80c0-25.6-22.4-48-48-48zm-144 0H192V96h128v32z"></path>
    ),
  },
  {
    id: 5,
    title: "5. Customer Support",
    description:
      "Our robust support team is at your disposal, if you need to change lawyers or resolve grievances.",
    icon: (
      <path d="M501.1 395.7L384 278.6c-23.1-23.1-57.6-27.6-85.4-13.9L192 158.1V96L64 0 0 64l96 128h62.1l106.6 106.6c-13.6 27.8-9.2 62.3 13.9 85.4l117.1 117.1c14.6 14.6 38.2 14.6 52.7 0l52.7-52.7c14.5-14.6 14.5-38.2 0-52.7zM331.7 225c28.3 0 54.9 11 74.9 31l19.4 19.4c15.8-6.9 30.8-16.5 43.8-29.5 37.1-37.1 49.7-89.3 37.9-136.7-2.2-9-13.5-12.1-20.1-5.5l-74.4 74.4-67.9-11.3L334 98.9l74.4-74.4c6.6-6.6 3.4-17.9-5.7-20.2-47.4-11.7-99.6.9-136.6 37.9-28.5 28.5-41.9 66.1-41.2 103.6l82.1 82.1c8.1-1.9 16.5-2.9 24.7-2.9zm-103.9 82l-56.7-56.7L18.7 402.8c-25 25-25 65.5 0 90.5s65.5 25 90.5 0l123.6-123.6c-7.6-19.9-9.9-41.6-5-62.7zM64 472c-13.2 0-24-10.8-24-24 0-13.3 10.7-24 24-24s24 10.7 24 24c0 13.2-10.7 24-24 24z"></path>
    ),
  },
];


export const faqsSection = [
  {
    question: "Are you an insurance company?",
    answer:
      "No, Medence is not an insurance company. However, we provide personalized legal services by connecting you with experienced lawyers on a before-the-event model of payment. This ensures you do not have to worry about any unforeseen legal expenses.",
  },
  {
    question:
      "Why is the plan pricing so affordable while lawyers outside charge so high?",
    answer:
      "Medence provides affordable pricing by leveraging a scalable and aggregation model that enables us to offer legal services at a lower cost while maintaining high-quality expertise. Our focus is on providing value to customers without the high overhead costs associated with traditional law firms.",
  },
  {
    question:
      "Can I avail the lawyer service after the trouble arises and not before?",
    answer:
      "While we specialise in providing before-the-event legal services to increase affordability, you can also avail the lawyer service after the event too. But in such cases the fees for litigation is higher and vary based on lawyers' charges.",
  },
  {
    question: "Can I contact my personal lawyer in emergency situations?",
    answer:
      "Yes, you can reach your personal lawyer for urgent matters. However, please note that response times may slightly vary depending on the severity of the situation.",
  },
  {
    question: "Is my information safe and confidential with Medence?",
    answer:
      "Yes, your information is secure and treated with the utmost confidentiality. We adhere to strict privacy policies to ensure that your legal matters and personal data are protected.",
  },
  {
    question: "Do you have in-house lawyers?",
    answer:
      "No we don't have in-house lawyers per se. Instead we partner with qualified lawyers and firms across all major cities.",
  },
];

export const comparison = [
  {
    label: "Price Tag",
    medence: "Starting at ₹199",
    others: "Expensive",
  },
  {
    label: "Price Clarity",
    medence: "Standard Pricing",
    others: "Uncertain & Hidden Pricing",
  },
  {
    label: "Quality",
    medence: "Avg. 19 Years of Experience",
    others: "Unsure of Quality",
  },
  {
    label: "Ease",
    medence: "Auto Case Updates",
    others: "Hassles & Runarounds",
  },
  {
    label: "Flexibility",
    medence: "Lawyer Replacement Option",
    others: "No Flexibility",
  },
];



export const testimonials = [
  {
    name: "Rahul Shrivastavan",
    role: "IT Professional",
    image: img1,
    text: "We have been planning to buy our first ever property. It was this time when my close friend told me to get the documents checked thoroughly. I used Medence's service — their lawyer found a legal issue that could have landed me in major trouble. Just that one review saved me from some financial disaster. Kudos to the team!",
    rating: 5,
  },
  {
    name: "Alok Mishra",
    role: "SDE Professional",
    image: img2,
    text: "My flatmate came across medence over his social media about their free rental agreement checker. We were already in trouble by then though. Our landlord without any warning or reason cut our deposit. And since we are young corporate guys we didn't want to further risk our careers by retaliating against landlord. But medence helped us recover our money from him legally without our involvement. Many other lawyers outside that we approached before meeting medence have inflated costs that were almost double of our 55k deposit. Medence gave us an easy way out here with their flexible plans. Made us feel it was fair. You guys are doing something that most startups fail which is impacting lives in a ways that actually matter.",
    rating: 5,
  },
  {
    name: "Pradeep Kumar",
    role: "Textile Business Owner",
    image: img3,
    text: "The customer team is highly responsive. While the lawyer himself was very professional from the start, what impressed me truly was their customer support. They responded to my concerns and made me calm whenever I felt anxious with my legal issue.",
    rating: 5,
  },
  {
    name: "G.Sneha",
    role: "Government Service",
    image: img4,
    text: "I was so tired with other divorce lawyers and their money extracting business. Medence's simple pricing is such a relief. My trust with my Medence personal lawyer is especially so warm. It feels good to know someone powerful has your back in such times. This is an amazing product! I highly back it.",
    rating: 5,
  },
  {
    name: "Ngvuyhum Semp",
    role: "Private Employee",
    image: img5,
    text: "There was a freeze on my IDFC bank account. Other lawyers charged more than my frozen savings, but Medence’s affordable pricing made it easy. My personal lawyer filed a writ and the bank was ordered to remove the freeze within 26 days. Crazy! Keep up the great work.",
    rating: 5,
  },
  {
    name: "Anonymous",
    role: "Undisclosed",
    image: imgUser,
    text: "I'm skeptical of landlords after being a victim twice. Medence’s rental checkup was a lifesaver. Honestly, I wouldn’t even think twice to pay for such service. You people are such a gift to all victims like me. Please come to my hometown too haha.",
    rating: 5,
  },
  {
    name: "Venkat Giri",
    role: "Business Owner",
    image: img6,
    text: "I approached Medence after a long deadlock of my grandfather's property. Our lawyer saw it from a different lens and gave us a way out. The case is still pending due to court delays but I fully trust Medence now. Both my lawyer and their customer team made all the difference.",
    rating: 5,
  },
];
