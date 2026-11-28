export type UserRole =
  | 'guest'
  | 'student'
  | 'faculty'
  | 'admin'
  | 'parent'
  | 'placement_officer'
  | 'recruiter'
  | 'club_coordinator'
  | 'librarian'
  | 'hostel_warden'
  | 'transport_manager'
  | 'accounts'
  | 'principal'
  | 'super_admin';

export interface User {
  id: string;
  uid?: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  photoURL?: string;
  department?: string;
  branch?: string;
  year?: string | number;
  section?: string;
  collegeId?: string;
  rollNumber?: string;
  employeeId?: string;
  semester?: number;
  phone?: string;
  batch?: string;
  cgpa?: number;
  hostelRoom?: string;
  busRoute?: string;
  emailVerified?: boolean;
  status?: 'active' | 'pending' | 'suspended';
  createdAt?: string;
  lastLogin?: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  subjectCode: string;
  subjectName: string;
  date: string;
  status: 'present' | 'absent' | 'excused';
}

export interface SubjectAttendance {
  subjectCode: string;
  subjectName: string;
  conducted: number;
  attended: number;
  percentage: number;
  facultyName: string;
}

export interface TimetableSlot {
  id: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
  time: string;
  subject: string;
  subjectCode: string;
  room: string;
  faculty: string;
  type: 'Lecture' | 'Lab' | 'Tutorial';
}

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  subjectCode: string;
  dueDate: string;
  maxMarks: number;
  description: string;
  status?: 'pending' | 'submitted' | 'graded';
  submittedFile?: string;
  obtainedMarks?: number;
  feedback?: string;
}

export interface ExamResult {
  id: string;
  semester: number;
  subjectCode: string;
  subjectName: string;
  credits: number;
  grade: string;
  marks: number;
  maxMarks: number;
}

export interface FeeStructure {
  id: string;
  semester: number;
  tuitionFee: number;
  hostelFee: number;
  libraryFee: number;
  examFee: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'partially_paid';
  paidAmount: number;
  totalAmount: number;
}

export interface Scholarship {
  id: string;
  title: string;
  provider: string;
  type: 'Government' | 'Private' | 'Merit-Based' | 'Need-Based';
  amount: number;
  deadline: string;
  minCgpa: number;
  maxFamilyIncome?: number;
  description: string;
  eligibilityCriteria: string[];
  appliedStatus?: 'not_applied' | 'pending' | 'approved' | 'rejected';
}

export interface JobListing {
  id: string;
  companyName: string;
  companyLogo?: string;
  title: string;
  type: 'Full-Time' | 'Internship' | 'PPO';
  package: string; // e.g. "12 LPA" or "₹40,000/mo"
  location: string;
  minCgpa: number;
  eligibleBranches: string[];
  deadline: string;
  description: string;
  rounds: string[];
  appliedCount: number;
  hasApplied?: boolean;
}

export interface CourseModule {
  id: string;
  title: string;
  code: string;
  instructor: string;
  description: string;
  thumbnail: string;
  progress: number;
  lessons: {
    id: string;
    title: string;
    duration: string;
    videoUrl?: string;
    completed: boolean;
  }[];
}

export interface SocialPost {
  id: string;
  authorName: string;
  authorAvatar: string;
  authorRole: string;
  content: string;
  imageUrl?: string;
  timestamp: string;
  likes: number;
  isLiked?: boolean;
  comments: {
    id: string;
    author: string;
    text: string;
    time: string;
  }[];
  category: 'General' | 'Club' | 'Placement' | 'Academic' | 'Event';
}

export interface CampusEvent {
  id: string;
  title: string;
  organizer: string;
  category: 'Tech' | 'Cultural' | 'Sports' | 'Workshop' | 'Seminar';
  date: string;
  time: string;
  venue: string;
  bannerImage: string;
  description: string;
  registered: boolean;
  registeredCount: number;
}

export interface LibraryBook {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  totalCopies: number;
  availableCopies: number;
  coverImage: string;
  isIssued?: boolean;
  dueDate?: string;
}

export interface HostelDetail {
  id: string;
  blockName: string;
  roomNumber: string;
  bedType: string;
  wardenName: string;
  wardenPhone: string;
  messMenuToday: {
    breakfast: string;
    lunch: string;
    snacks: string;
    dinner: string;
  };
}

export interface TransportRoute {
  id: string;
  routeName: string;
  busNumber: string;
  driverName: string;
  driverPhone: string;
  stops: string[];
  pickupTime: string;
  currentLocationName: string;
  status: 'On Time' | 'Delayed' | 'Completed';
}

export interface MarketplaceItem {
  id: string;
  title: string;
  price: number;
  category: 'Books' | 'Electronics' | 'Bicycles' | 'Furniture' | 'Miscellaneous';
  condition: 'Like New' | 'Good' | 'Fair';
  sellerName: string;
  sellerContact: string;
  imageUrl: string;
  description: string;
  postedDate: string;
}

export interface AlumniProfile {
  id: string;
  name: string;
  graduationYear: number;
  department: string;
  currentCompany: string;
  designation: string;
  location: string;
  avatar: string;
  openToMentorship: boolean;
}

export interface ComplaintTicket {
  id: string;
  ticketId: string;
  title: string;
  category: 'Hostel' | 'Academic' | 'Transport' | 'Infrastructure' | 'Mess' | 'Other';
  description: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  priority: 'Low' | 'Medium' | 'High';
  raisedBy: string;
  date: string;
  resolutionNote?: string;
}

export type NotificationCategory =
  | 'Academic'
  | 'Deadline'
  | 'Placement'
  | 'Alert'
  | 'Campus'
  | 'Finance';

export type NotificationPriority = 'urgent' | 'high' | 'normal';

export interface CampusNotification {
  id: string;
  title: string;
  message: string;
  category: NotificationCategory;
  priority: NotificationPriority;
  timestamp: string;
  createdAtIso: string;
  deadline?: string;
  source: string;
  targetRoles?: UserRole[];
  actionTab?: string;
  actionLabel?: string;
  isRead: boolean;
  isPinned?: boolean;
}

