// ─── Seed Data ───────────────────────────────────────────────────────────────
const employees = [
  {
    id: 1,
    firstName: 'Aryan',
    lastName: 'Sharma',
    email: 'aryan@ems.com',
    password: 'aryan123',
    role: 'Frontend Developer',
    avatar: 'AS',
    tasks: [
      {
        id: 't1',
        title: 'Redesign Landing Page',
        description: 'Update the hero section and overall visual refresh of the main landing page.',
        date: '2026-06-10',
        category: 'Design',
        priority: 'High',
        active: false,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        id: 't2',
        title: 'Fix Navbar Bug',
        description: 'Resolve the dropdown menu issue on mobile viewports.',
        date: '2026-06-05',
        category: 'Development',
        priority: 'Medium',
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
    ],
  },
  {
    id: 2,
    firstName: 'Priya',
    lastName: 'Mehta',
    email: 'priya@ems.com',
    password: 'priya123',
    role: 'Backend Developer',
    avatar: 'PM',
    tasks: [
      {
        id: 't3',
        title: 'Build REST API',
        description: 'Create endpoints for the employee dashboard data.',
        date: '2026-06-15',
        category: 'Development',
        priority: 'High',
        active: false,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        id: 't4',
        title: 'Database Optimization',
        description: 'Review query performance and add indexes where needed.',
        date: '2026-05-30',
        category: 'DevOps',
        priority: 'Low',
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
    ],
  },
  {
    id: 3,
    firstName: 'Rohan',
    lastName: 'Verma',
    email: 'rohan@ems.com',
    password: 'rohan123',
    role: 'UI/UX Designer',
    avatar: 'RV',
    tasks: [
      {
        id: 't5',
        title: 'Create Design System',
        description: 'Build a comprehensive design system with colors, typography and components.',
        date: '2026-06-20',
        category: 'Design',
        priority: 'High',
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        id: 't6',
        title: 'Mobile Wireframes',
        description: 'Design low-fidelity wireframes for the mobile application.',
        date: '2026-05-28',
        category: 'Design',
        priority: 'Medium',
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      },
    ],
  },
  {
    id: 4,
    firstName: 'Sneha',
    lastName: 'Patil',
    email: 'sneha@ems.com',
    password: 'sneha123',
    role: 'QA Engineer',
    avatar: 'SP',
    tasks: [
      {
        id: 't7',
        title: 'Write Test Cases',
        description: 'Document test cases for the new checkout flow.',
        date: '2026-06-08',
        category: 'Testing',
        priority: 'Medium',
        active: false,
        newTask: true,
        completed: false,
        failed: false,
      },
    ],
  },
  {
    id: 5,
    firstName: 'Kabir',
    lastName: 'Singh',
    email: 'kabir@ems.com',
    password: 'kabir123',
    role: 'DevOps Engineer',
    avatar: 'KS',
    tasks: [
      {
        id: 't8',
        title: 'Setup CI/CD Pipeline',
        description: 'Configure GitHub Actions for automated deployment to staging.',
        date: '2026-06-12',
        category: 'DevOps',
        priority: 'High',
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
    ],
  },
];

const admin = [
  {
    id: 'admin1',
    email: 'admin@ems.com',
    password: 'admin123',
    firstName: 'Admin',
    role: 'Administrator',
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
export const getLocalEmployees = () => {
  const stored = localStorage.getItem('employees');
  if (!stored) {
    localStorage.setItem('employees', JSON.stringify(employees));
    return employees;
  }
  return JSON.parse(stored);
};

export const setLocalEmployees = (data) => {
  localStorage.setItem('employees', JSON.stringify(data));
};

export const getLocalAdmin = () => {
  const stored = localStorage.getItem('admin');
  if (!stored) {
    localStorage.setItem('admin', JSON.stringify(admin));
    return admin;
  }
  return JSON.parse(stored);
};

export const initializeData = () => {
  if (!localStorage.getItem('employees')) {
    localStorage.setItem('employees', JSON.stringify(employees));
  }
  if (!localStorage.getItem('admin')) {
    localStorage.setItem('admin', JSON.stringify(admin));
  }
};
