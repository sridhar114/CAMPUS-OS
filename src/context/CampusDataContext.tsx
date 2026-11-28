import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  SubjectAttendance,
  Assignment,
  FeeStructure,
  Scholarship,
  JobListing,
  CourseModule,
  SocialPost,
  CampusEvent,
  LibraryBook,
  HostelDetail,
  TransportRoute,
  MarketplaceItem,
  ComplaintTicket,
  AlumniProfile,
  ExamResult,
  TimetableSlot,
  CampusNotification,
} from '../types';

import {
  MOCK_ATTENDANCE,
  MOCK_ASSIGNMENTS,
  MOCK_FEES,
  MOCK_SCHOLARSHIPS,
  MOCK_JOBS,
  MOCK_COURSES,
  MOCK_SOCIAL_POSTS,
  MOCK_EVENTS,
  MOCK_BOOKS,
  MOCK_HOSTEL,
  MOCK_TRANSPORT,
  MOCK_MARKETPLACE,
  MOCK_COMPLAINTS,
  MOCK_ALUMNI,
  MOCK_RESULTS,
  MOCK_TIMETABLE,
  MOCK_NOTIFICATIONS,
} from '../mockData/initialData';

interface CampusDataContextType {
  attendance: SubjectAttendance[];
  markAttendance: (subjectCode: string, isPresent: boolean) => void;
  assignments: Assignment[];
  submitAssignment: (assignmentId: string, fileName: string) => void;
  addAssignment: (newAsg: Omit<Assignment, 'id'>) => void;
  fees: FeeStructure;
  payFees: (amount: number) => void;
  scholarships: Scholarship[];
  applyScholarship: (scholarshipId: string) => void;
  jobs: JobListing[];
  applyJob: (jobId: string) => void;
  addJob: (newJob: Omit<JobListing, 'id' | 'appliedCount' | 'hasApplied'>) => void;
  courses: CourseModule[];
  toggleLessonComplete: (courseId: string, lessonId: string) => void;
  posts: SocialPost[];
  addPost: (content: string, category: SocialPost['category'], imageUrl?: string) => void;
  likePost: (postId: string) => void;
  addComment: (postId: string, commentText: string) => void;
  events: CampusEvent[];
  registerEvent: (eventId: string) => void;
  books: LibraryBook[];
  issueBook: (bookId: string) => void;
  returnBook: (bookId: string) => void;
  hostel: HostelDetail;
  transport: TransportRoute;
  marketplaceItems: MarketplaceItem[];
  addMarketplaceItem: (item: Omit<MarketplaceItem, 'id' | 'postedDate'>) => void;
  complaints: ComplaintTicket[];
  addComplaint: (complaint: Omit<ComplaintTicket, 'id' | 'ticketId' | 'status' | 'date'>) => void;
  submitComplaint: (category: any, subject: string, description: string) => void;
  alumni: AlumniProfile[];
  requestMentorship: (alumniId: string) => void;
  results: ExamResult[];
  timetable: TimetableSlot[];
  MOCK_TIMETABLE: TimetableSlot[];
  notifications: CampusNotification[];
  unreadNotificationsCount: number;
  markNotificationRead: (id: string) => void;
  markNotificationUnread: (id: string) => void;
  markAllNotificationsRead: () => void;
  toggleNotificationPin: (id: string) => void;
  dismissNotification: (id: string) => void;
  addNotification: (
    notification: Omit<CampusNotification, 'id' | 'timestamp' | 'createdAtIso' | 'isRead'>
  ) => void;
}

const CampusDataContext = createContext<CampusDataContextType | undefined>(undefined);

export const CampusDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [attendance, setAttendance] = useState<SubjectAttendance[]>(MOCK_ATTENDANCE);
  const [assignments, setAssignments] = useState<Assignment[]>(MOCK_ASSIGNMENTS);
  const [fees, setFees] = useState<FeeStructure>(MOCK_FEES);
  const [scholarships, setScholarships] = useState<Scholarship[]>(MOCK_SCHOLARSHIPS);
  const [jobs, setJobs] = useState<JobListing[]>(MOCK_JOBS);
  const [courses, setCourses] = useState<CourseModule[]>(MOCK_COURSES);
  const [posts, setPosts] = useState<SocialPost[]>(MOCK_SOCIAL_POSTS);
  const [events, setEvents] = useState<CampusEvent[]>(MOCK_EVENTS);
  const [books, setBooks] = useState<LibraryBook[]>(MOCK_BOOKS);
  const [hostel] = useState<HostelDetail>(MOCK_HOSTEL);
  const [transport] = useState<TransportRoute>(MOCK_TRANSPORT);
  const [marketplaceItems, setMarketplaceItems] = useState<MarketplaceItem[]>(MOCK_MARKETPLACE);
  const [complaints, setComplaints] = useState<ComplaintTicket[]>(MOCK_COMPLAINTS);
  const [alumni, setAlumni] = useState<AlumniProfile[]>(MOCK_ALUMNI);
  const [results] = useState<ExamResult[]>(MOCK_RESULTS);
  const [notifications, setNotifications] = useState<CampusNotification[]>(MOCK_NOTIFICATIONS);

  const unreadNotificationsCount = notifications.filter((n) => !n.isRead).length;

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const markNotificationUnread = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: false } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const toggleNotificationPin = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isPinned: !n.isPinned } : n))
    );
  };

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const addNotification = (
    notification: Omit<CampusNotification, 'id' | 'timestamp' | 'createdAtIso' | 'isRead'>
  ) => {
    const created: CampusNotification = {
      ...notification,
      id: `ntf_${Date.now()}`,
      timestamp: 'Just now',
      createdAtIso: new Date().toISOString(),
      isRead: false,
    };
    setNotifications((prev) => [created, ...prev]);
  };

  const requestMentorship = (alumniId: string) => {
    setAlumni((prev) =>
      prev.map((a) => (a.id === alumniId ? { ...a, mentorshipRequested: true } : a))
    );
  };

  const submitComplaint = (category: any, subject: string, description: string) => {
    addComplaint({
      category,
      title: subject,
      description,
      priority: 'Medium',
      raisedBy: 'Aarav Sharma',
    });
  };

  // 1. Attendance Action
  const markAttendance = (subjectCode: string, isPresent: boolean) => {
    setAttendance((prev) =>
      prev.map((sub) => {
        if (sub.subjectCode === subjectCode) {
          const conducted = sub.conducted + 1;
          const attended = sub.attended + (isPresent ? 1 : 0);
          const percentage = Number(((attended / conducted) * 100).toFixed(2));
          return { ...sub, conducted, attended, percentage };
        }
        return sub;
      })
    );
  };

  // 2. Assignment Actions
  const submitAssignment = (assignmentId: string, fileName: string) => {
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === assignmentId ? { ...a, status: 'submitted', submittedFile: fileName } : a
      )
    );
  };

  const addAssignment = (newAsg: Omit<Assignment, 'id'>) => {
    const created: Assignment = {
      ...newAsg,
      id: `asg_${Date.now()}`,
      status: 'pending',
    };
    setAssignments((prev) => [created, ...prev]);
    addNotification({
      title: `New Assignment Posted: ${newAsg.title}`,
      message: `${newAsg.subject} (${newAsg.subjectCode}) assignment has been published. Maximum marks: ${newAsg.maxMarks}.`,
      category: 'Deadline',
      priority: 'high',
      deadline: newAsg.dueDate,
      source: `${newAsg.subjectCode} Course LMS`,
      targetRoles: ['student', 'faculty'],
      actionTab: 'lms',
      actionLabel: 'Open LMS Portal',
    });
  };

  // 3. Fee Payment
  const payFees = (amount: number) => {
    setFees((prev) => {
      const paidAmount = prev.paidAmount + amount;
      const status = paidAmount >= prev.totalAmount ? 'paid' : 'partially_paid';
      return { ...prev, paidAmount, status };
    });
  };

  // 4. Scholarship Application
  const applyScholarship = (scholarshipId: string) => {
    setScholarships((prev) =>
      prev.map((s) => (s.id === scholarshipId ? { ...s, appliedStatus: 'pending' } : s))
    );
  };

  // 5. Job Application & Job Creation
  const applyJob = (jobId: string) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId ? { ...j, hasApplied: true, appliedCount: j.appliedCount + 1 } : j
      )
    );
  };

  const addJob = (newJob: Omit<JobListing, 'id' | 'appliedCount' | 'hasApplied'>) => {
    const created: JobListing = {
      ...newJob,
      id: `job_${Date.now()}`,
      appliedCount: 0,
      hasApplied: false,
    };
    setJobs((prev) => [created, ...prev]);
    addNotification({
      title: `New Placement Drive: ${newJob.companyName} — ${newJob.title}`,
      message: `${newJob.type} opportunity offering ${newJob.package}. Minimum CGPA: ${newJob.minCgpa}.`,
      category: 'Placement',
      priority: 'high',
      deadline: newJob.deadline,
      source: 'Training & Placement Cell',
      targetRoles: ['student', 'placement_officer', 'recruiter'],
      actionTab: 'placements',
      actionLabel: 'View Job Drive',
    });
  };

  // 6. Course Progress
  const toggleLessonComplete = (courseId: string, lessonId: string) => {
    setCourses((prev) =>
      prev.map((course) => {
        if (course.id === courseId) {
          const updatedLessons = course.lessons.map((l) =>
            l.id === lessonId ? { ...l, completed: !l.completed } : l
          );
          const completedCount = updatedLessons.filter((l) => l.completed).length;
          const progress = Math.round((completedCount / updatedLessons.length) * 100);
          return { ...course, lessons: updatedLessons, progress };
        }
        return course;
      })
    );
  };

  // 7. Social Posts
  const addPost = (content: string, category: SocialPost['category'], imageUrl?: string) => {
    const created: SocialPost = {
      id: `post_${Date.now()}`,
      authorName: 'Aarav Sharma',
      authorAvatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
      authorRole: 'Student (CSE)',
      content,
      category,
      imageUrl,
      timestamp: 'Just now',
      likes: 0,
      isLiked: false,
      comments: [],
    };
    setPosts((prev) => [created, ...prev]);
  };

  const likePost = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const isLiked = !p.isLiked;
          const likes = isLiked ? p.likes + 1 : p.likes - 1;
          return { ...p, isLiked, likes };
        }
        return p;
      })
    );
  };

  const addComment = (postId: string, commentText: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const newComment = {
            id: `cmt_${Date.now()}`,
            author: 'Aarav Sharma',
            text: commentText,
            time: 'Just now',
          };
          return { ...p, comments: [...p.comments, newComment] };
        }
        return p;
      })
    );
  };

  // 8. Events
  const registerEvent = (eventId: string) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId
          ? { ...e, registered: !e.registered, registeredCount: e.registered ? e.registeredCount - 1 : e.registeredCount + 1 }
          : e
      )
    );
  };

  // 9. Library
  const issueBook = (bookId: string) => {
    setBooks((prev) =>
      prev.map((b) =>
        b.id === bookId
          ? {
              ...b,
              availableCopies: Math.max(0, b.availableCopies - 1),
              isIssued: true,
              dueDate: '2026-08-15',
            }
          : b
      )
    );
  };

  const returnBook = (bookId: string) => {
    setBooks((prev) =>
      prev.map((b) =>
        b.id === bookId
          ? {
              ...b,
              availableCopies: b.availableCopies + 1,
              isIssued: false,
              dueDate: undefined,
            }
          : b
      )
    );
  };

  // 10. Marketplace
  const addMarketplaceItem = (item: Omit<MarketplaceItem, 'id' | 'postedDate'>) => {
    const newItem: MarketplaceItem = {
      ...item,
      id: `mkt_${Date.now()}`,
      postedDate: 'Today',
    };
    setMarketplaceItems((prev) => [newItem, ...prev]);
  };

  // 11. Complaints
  const addComplaint = (
    complaint: Omit<ComplaintTicket, 'id' | 'ticketId' | 'status' | 'date'>
  ) => {
    const ticketId = `TKT-2026-${Math.floor(100 + Math.random() * 900)}`;
    const newTicket: ComplaintTicket = {
      ...complaint,
      id: `cmp_${Date.now()}`,
      ticketId,
      status: 'Open',
      date: new Date().toISOString().split('T')[0],
    };
    setComplaints((prev) => [newTicket, ...prev]);
    addNotification({
      title: `Ticket Logged (${ticketId}): ${complaint.title}`,
      message: `A new ${complaint.category} ticket has been routed for review.`,
      category: 'Alert',
      priority: complaint.priority === 'High' ? 'urgent' : 'normal',
      source: 'Student Redressal Cell',
      actionTab: 'complaints',
      actionLabel: 'Open Grievances',
    });
  };

  return (
    <CampusDataContext.Provider
      value={{
        attendance,
        markAttendance,
        assignments,
        submitAssignment,
        addAssignment,
        fees,
        payFees,
        scholarships,
        applyScholarship,
        jobs,
        applyJob,
        addJob,
        courses,
        toggleLessonComplete,
        posts,
        addPost,
        likePost,
        addComment,
        events,
        registerEvent,
        books,
        issueBook,
        returnBook,
        hostel,
        transport,
        marketplaceItems,
        addMarketplaceItem,
        complaints,
        addComplaint,
        submitComplaint,
        alumni,
        requestMentorship,
        results,
        timetable: MOCK_TIMETABLE,
        MOCK_TIMETABLE,
        notifications,
        unreadNotificationsCount,
        markNotificationRead,
        markNotificationUnread,
        markAllNotificationsRead,
        toggleNotificationPin,
        dismissNotification,
        addNotification,
      }}
    >
      {children}
    </CampusDataContext.Provider>
  );
};

export const useCampusData = () => {
  const context = useContext(CampusDataContext);
  if (!context) {
    throw new Error('useCampusData must be used within a CampusDataProvider');
  }
  return context;
};
