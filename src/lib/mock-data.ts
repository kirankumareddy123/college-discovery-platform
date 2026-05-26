import { College } from "@/types";

export const MOCK_COLLEGES: College[] = [
  {
    id: "1",
    slug: "iit-bombay",
    name: "Indian Institute of Technology Bombay",
    location: "Mumbai, Maharashtra",
    fees: 200000,
    rating: 4.8,
    coverImage: "https://images.unsplash.com/photo-1541339907198-943c36fbb00d?w=800",
    overview:
      "IIT Bombay is one of India's premier engineering institutes, known for its excellence in research and academics. Located in Mumbai, it has a strong alumni network and industry connections.",
    courses: [
      {
        id: "c1",
        name: "Computer Science & Engineering",
        duration: "4 years",
        fees: 200000,
        seats: 150,
      },
      {
        id: "c2",
        name: "Electrical Engineering",
        duration: "4 years",
        fees: 200000,
        seats: 120,
      },
      {
        id: "c3",
        name: "Mechanical Engineering",
        duration: "4 years",
        fees: 200000,
        seats: 130,
      },
      {
        id: "c4",
        name: "Civil Engineering",
        duration: "4 years",
        fees: 200000,
        seats: 100,
      },
    ],
    placements: {
      averagePackage: 1400000,
      highestPackage: 5500000,
      topRecruiters: [
        "Microsoft",
        "Google",
        "Goldman Sachs",
        "JP Morgan",
        "Amazon",
      ],
      placementRate: 98,
    },
    reviews: [
      {
        id: "r1",
        author: "Arjun Patel",
        rating: 5,
        title: "Exceptional Learning Experience",
        body: "IIT Bombay provided me with world-class education and exposure to cutting-edge research. The faculty is highly knowledgeable and the campus infrastructure is excellent.",
        date: "2024-01-15",
      },
      {
        id: "r2",
        author: "Priya Sharma",
        rating: 4,
        title: "Great for Career Growth",
        body: "The placement cell is very proactive. Many top companies visit for placements. Academics is rigorous but rewarding.",
        date: "2024-02-20",
      },
    ],
    tags: ["IIT", "Engineering", "Top Tier", "Research Focused"],
    examAccepted: ["JEE Advanced"],
    ownership: "government",
  },
  {
    id: "2",
    slug: "iit-delhi",
    name: "Indian Institute of Technology Delhi",
    location: "New Delhi",
    fees: 200000,
    rating: 4.7,
    coverImage: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800",
    overview:
      "IIT Delhi is one of the leading engineering institutes in India, established in 1961. Known for its strong academics and industry placements.",
    courses: [
      {
        id: "c5",
        name: "Computer Science & Engineering",
        duration: "4 years",
        fees: 200000,
        seats: 140,
      },
      {
        id: "c6",
        name: "Electrical Engineering",
        duration: "4 years",
        fees: 200000,
        seats: 120,
      },
      {
        id: "c7",
        name: "Mechanical Engineering",
        duration: "4 years",
        fees: 200000,
        seats: 125,
      },
    ],
    placements: {
      averagePackage: 1350000,
      highestPackage: 5200000,
      topRecruiters: [
        "Microsoft",
        "Google",
        "Adobe",
        "Flipkart",
        "Amazon",
      ],
      placementRate: 97,
    },
    reviews: [
      {
        id: "r3",
        author: "Rohit Kumar",
        rating: 5,
        title: "Perfect Mix of Academics and Opportunities",
        body: "IIT Delhi offers a perfect balance between rigorous academics and excellent placement opportunities. The faculty is supportive and the campus life is vibrant.",
        date: "2024-01-10",
      },
    ],
    tags: ["IIT", "Engineering", "Delhi NCR", "Top Tier"],
    examAccepted: ["JEE Advanced"],
    ownership: "government",
  },
  {
    id: "3",
    slug: "delhi-university",
    name: "University of Delhi",
    location: "New Delhi",
    fees: 80000,
    rating: 3.8,
    coverImage: "https://images.unsplash.com/photo-1553531088-d4b37ff44db0?w=800",
    overview:
      "University of Delhi is one of the oldest universities in India, offering a wide range of undergraduate and postgraduate programs across multiple disciplines.",
    courses: [
      {
        id: "c8",
        name: "Bachelor of Science (Physics)",
        duration: "3 years",
        fees: 40000,
        seats: 200,
      },
      {
        id: "c9",
        name: "Bachelor of Science (Computer Science)",
        duration: "3 years",
        fees: 80000,
        seats: 180,
      },
      {
        id: "c10",
        name: "Bachelor of Commerce",
        duration: "3 years",
        fees: 50000,
        seats: 250,
      },
      {
        id: "c11",
        name: "Bachelor of Arts",
        duration: "3 years",
        fees: 30000,
        seats: 300,
      },
    ],
    placements: {
      averagePackage: 600000,
      highestPackage: 2500000,
      topRecruiters: ["TCS", "Infosys", "Deloitte", "EY", "Accenture"],
      placementRate: 75,
    },
    reviews: [
      {
        id: "r4",
        author: "Anya Singh",
        rating: 4,
        title: "Historic Institution with Modern Approach",
        body: "DU has great faculty and a rich academic heritage. The city campus is well-connected and offers good networking opportunities.",
        date: "2024-02-05",
      },
    ],
    tags: ["University", "Delhi", "Affordable", "Multi-discipline"],
    examAccepted: ["CUET"],
    ownership: "government",
  },
  {
    id: "4",
    slug: "bits-pilani",
    name: "BITS Pilani",
    location: "Pilani, Rajasthan",
    fees: 800000,
    rating: 4.5,
    coverImage: "https://images.unsplash.com/photo-1564629238a2d05a0c1f8db4d4d3b5b5?w=800",
    overview:
      "BITS Pilani is a leading private engineering and science institute known for innovative curriculum and industry connections. Campus life and student opportunities are world-class.",
    courses: [
      {
        id: "c12",
        name: "B.E. Computer Science",
        duration: "4 years",
        fees: 800000,
        seats: 200,
      },
      {
        id: "c13",
        name: "B.E. Electrical & Electronics",
        duration: "4 years",
        fees: 800000,
        seats: 150,
      },
      {
        id: "c14",
        name: "B.E. Mechanical Engineering",
        duration: "4 years",
        fees: 800000,
        seats: 160,
      },
      {
        id: "c15",
        name: "B.Sc. Physics",
        duration: "4 years",
        fees: 600000,
        seats: 80,
      },
    ],
    placements: {
      averagePackage: 1100000,
      highestPackage: 4500000,
      topRecruiters: [
        "Microsoft",
        "Google",
        "Amazon",
        "Samsung",
        "Intel",
      ],
      placementRate: 96,
    },
    reviews: [
      {
        id: "r5",
        author: "Sanjay Desai",
        rating: 5,
        title: "Transformative Educational Experience",
        body: "BITS Pilani transformed my perspective on learning. The innovative curriculum, excellent faculty, and vibrant campus life made it an unforgettable experience.",
        date: "2024-01-20",
      },
      {
        id: "r6",
        author: "Neha Bansal",
        rating: 4,
        title: "Premium Education Worth Every Penny",
        body: "High fees but you get what you pay for. Excellent placement record and industry exposure. Great campus and hostel facilities.",
        date: "2024-02-10",
      },
    ],
    tags: ["Private", "Engineering", "Premium", "Rajasthan"],
    examAccepted: ["JEE Main", "BITSAT"],
    ownership: "private",
  },
  {
    id: "5",
    slug: "manipal-university",
    name: "Manipal University",
    location: "Manipal, Karnataka",
    fees: 600000,
    rating: 4.2,
    coverImage: "https://images.unsplash.com/photo-1562774662-52e1a44da677?w=800",
    overview:
      "Manipal University is a premier private research university with a global outlook. It offers diverse programs and has strong industry connections.",
    courses: [
      {
        id: "c16",
        name: "B.Tech Computer Science",
        duration: "4 years",
        fees: 600000,
        seats: 250,
      },
      {
        id: "c17",
        name: "B.Tech Mechanical Engineering",
        duration: "4 years",
        fees: 600000,
        seats: 200,
      },
      {
        id: "c18",
        name: "B.Tech Electronics & Communication",
        duration: "4 years",
        fees: 600000,
        seats: 150,
      },
      {
        id: "c19",
        name: "B.Tech Civil Engineering",
        duration: "4 years",
        fees: 550000,
        seats: 120,
      },
    ],
    placements: {
      averagePackage: 900000,
      highestPackage: 3800000,
      topRecruiters: [
        "Infosys",
        "TCS",
        "Wipro",
        "Cognizant",
        "Accenture",
      ],
      placementRate: 94,
    },
    reviews: [
      {
        id: "r7",
        author: "Vikram Reddy",
        rating: 4,
        title: "Good All-Round University",
        body: "Manipal offers a good mix of academics, placements, and campus life. The faculty is experienced and the infrastructure is modern.",
        date: "2024-01-25",
      },
    ],
    tags: ["Private", "Engineering", "Karnataka", "Diverse Programs"],
    examAccepted: ["JEE Main", "MET"],
    ownership: "private",
  },
  {
    id: "6",
    slug: "srm-university",
    name: "SRM University",
    location: "Chennai, Tamil Nadu",
    fees: 500000,
    rating: 3.9,
    coverImage: "https://images.unsplash.com/photo-1567427281552-d7ee1b4b5f11?w=800",
    overview:
      "SRM University is one of India's largest private research institutions with excellent academic programs and modern infrastructure.",
    courses: [
      {
        id: "c20",
        name: "B.Tech Computer Science",
        duration: "4 years",
        fees: 500000,
        seats: 300,
      },
      {
        id: "c21",
        name: "B.Tech Mechanical Engineering",
        duration: "4 years",
        fees: 500000,
        seats: 250,
      },
      {
        id: "c22",
        name: "B.Tech Electronics & Communication",
        duration: "4 years",
        fees: 500000,
        seats: 200,
      },
    ],
    placements: {
      averagePackage: 750000,
      highestPackage: 3200000,
      topRecruiters: [
        "TCS",
        "Infosys",
        "Wipro",
        "HCL",
        "Tech Mahindra",
      ],
      placementRate: 92,
    },
    reviews: [
      {
        id: "r8",
        author: "Kavya Nair",
        rating: 4,
        title: "Solid Engineering Education",
        body: "SRM has good placements and decent infrastructure. The campus is spacious and the faculty is generally good. Good value for money.",
        date: "2024-02-02",
      },
    ],
    tags: ["Private", "Engineering", "Tamil Nadu", "Large Intake"],
    examAccepted: ["JEE Main", "SRMJEEE"],
    ownership: "private",
  },
  {
    id: "7",
    slug: "vit-vellore",
    name: "VIT Vellore",
    location: "Vellore, Tamil Nadu",
    fees: 550000,
    rating: 4.1,
    coverImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800",
    overview:
      "Vellore Institute of Technology is known for its strong technical education and industry partnerships. VIT maintains high academic standards and has excellent placement records.",
    courses: [
      {
        id: "c23",
        name: "B.Tech Computer Science",
        duration: "4 years",
        fees: 550000,
        seats: 280,
      },
      {
        id: "c24",
        name: "B.Tech Mechanical Engineering",
        duration: "4 years",
        fees: 550000,
        seats: 240,
      },
      {
        id: "c25",
        name: "B.Tech Civil Engineering",
        duration: "4 years",
        fees: 500000,
        seats: 180,
      },
    ],
    placements: {
      averagePackage: 850000,
      highestPackage: 3500000,
      topRecruiters: [
        "Infosys",
        "TCS",
        "Cognizant",
        "Accenture",
        "Capgemini",
      ],
      placementRate: 93,
    },
    reviews: [
      {
        id: "r9",
        author: "Ravi Shankar",
        rating: 4,
        title: "Strong Technical Foundation",
        body: "VIT provides strong technical training and good placements. The faculty is supportive and the curriculum is industry-oriented.",
        date: "2024-01-30",
      },
    ],
    tags: ["Private", "Engineering", "Tamil Nadu", "Tech-focused"],
    examAccepted: ["JEE Main", "VITEEE"],
    ownership: "private",
  },
  {
    id: "8",
    slug: "nit-trichy",
    name: "National Institute of Technology Trichy",
    location: "Tiruchirappalli, Tamil Nadu",
    fees: 220000,
    rating: 4.4,
    coverImage: "https://images.unsplash.com/photo-1555880708-3b0d5c7a5d2c?w=800",
    overview:
      "NIT Trichy is one of the premier National Institutes of Technology in India with excellent academic programs and strong industry connections.",
    courses: [
      {
        id: "c26",
        name: "B.Tech Computer Science",
        duration: "4 years",
        fees: 220000,
        seats: 180,
      },
      {
        id: "c27",
        name: "B.Tech Mechanical Engineering",
        duration: "4 years",
        fees: 220000,
        seats: 150,
      },
      {
        id: "c28",
        name: "B.Tech Civil Engineering",
        duration: "4 years",
        fees: 220000,
        seats: 120,
      },
    ],
    placements: {
      averagePackage: 1000000,
      highestPackage: 4200000,
      topRecruiters: [
        "Microsoft",
        "Google",
        "Amazon",
        "TCS",
        "Infosys",
      ],
      placementRate: 95,
    },
    reviews: [
      {
        id: "r10",
        author: "Harini Sundaram",
        rating: 5,
        title: "NIT Excellence at Government Institute Price",
        body: "NIT Trichy offers excellent education at a reasonable cost. The placement cell is very active and the faculty is highly qualified.",
        date: "2024-02-15",
      },
    ],
    tags: ["NIT", "Government", "Engineering", "Tamil Nadu"],
    examAccepted: ["JEE Main"],
    ownership: "government",
  },
];

export const getCollegeBySlug = (slug: string): College | undefined => {
  return MOCK_COLLEGES.find((college) => college.slug === slug);
};

export const getCollegeById = (id: string): College | undefined => {
  return MOCK_COLLEGES.find((college) => college.id === id);
};

export const filterColleges = (filters: {
  search?: string;
  location?: string;
  minFees?: number;
  maxFees?: number;
  minRating?: number;
  ownership?: "government" | "private";
}): College[] => {
  return MOCK_COLLEGES.filter((college) => {
    if (
      filters.search &&
      !college.name
        .toLowerCase()
        .includes(filters.search.toLowerCase())
    ) {
      return false;
    }
    if (
      filters.location &&
      !college.location
        .toLowerCase()
        .includes(filters.location.toLowerCase())
    ) {
      return false;
    }
    if (filters.minFees && college.fees < filters.minFees) {
      return false;
    }
    if (filters.maxFees && college.fees > filters.maxFees) {
      return false;
    }
    if (filters.minRating && college.rating < filters.minRating) {
      return false;
    }
    if (filters.ownership && college.ownership !== filters.ownership) {
      return false;
    }
    return true;
  });
};
