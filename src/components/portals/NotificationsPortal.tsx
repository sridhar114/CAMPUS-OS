import React, { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCampusData } from '../../context/CampusDataContext';
import {
  CampusNotification,
  NotificationCategory,
  NotificationPriority,
  UserRole,
} from '../../types';
import {
  Bell,
  Clock,
  AlertTriangle,
  CheckCheck,
  Search,
  Pin,
  Trash2,
  ArrowUpRight,
  Send,
  RefreshCw,
  CalendarClock,
  Check,
  Radio,
  Plus,
  X,
  RotateCcw,
} from 'lucide-react';

interface NotificationsPortalProps {
  onNavigate?: (tab: string) => void;
}

const BROADCAST_AUTHORIZED_ROLES: UserRole[] = [
  'faculty',
  'admin',
  'principal',
  'super_admin',
  'placement_officer',
  'hostel_warden',
  'transport_manager',
  'librarian',
  'accounts',
];

const CATEGORIES: ('All' | NotificationCategory)[] = [
  'All',
  'Deadline',
  'Alert',
  'Academic',
  'Placement',
  'Finance',
  'Campus',
];

const LIVE_INCOMING_STREAM_POOL: Omit<
  CampusNotification,
  'id' | 'timestamp' | 'createdAtIso' | 'isRead'
>[] = [
  {
    title: 'Central Server Maintenance Window Scheduled',
    message:
      'Campus Wi-Fi authentication nodes in Academic Block C will undergo a 10-minute rolling restart at 02:00 AM tonight.',
    category: 'Campus',
    priority: 'normal',
    source: 'Campus IT Infrastructure',
    actionTab: 'complaints',
    actionLabel: 'Report Connectivity Issue',
  },
  {
    title: 'CS602 Cloud Computing Quiz Opens Tomorrow',
    message:
      'Timed 25-minute quiz covering Kubernetes orchestration and distributed consensus opens at 09:00 AM in the LMS portal.',
    category: 'Deadline',
    priority: 'high',
    deadline: '2026-11-28 09:00',
    source: 'Prof. Ananya Roy · CSE',
    targetRoles: ['student', 'faculty'],
    actionTab: 'lms',
    actionLabel: 'Go to LMS',
  },
  {
    title: 'Microsoft Internship Pre-Placement Talk Room Changed',
    message:
      'The 04:00 PM session has moved from Seminar Hall B to Main Auditorium due to high student registration.',
    category: 'Placement',
    priority: 'urgent',
    deadline: '2026-11-27 16:00',
    source: 'Training & Placement Cell',
    targetRoles: ['student', 'placement_officer', 'recruiter'],
    actionTab: 'placements',
    actionLabel: 'View Drive Details',
  },
];

export const NotificationsPortal: React.FC<NotificationsPortalProps> = ({ onNavigate }) => {
  const { user, role } = useAuth();
  const {
    notifications,
    attendance,
    assignments,
    markNotificationRead,
    markNotificationUnread,
    markAllNotificationsRead,
    toggleNotificationPin,
    dismissNotification,
    addNotification,
  } = useCampusData();

  const [selectedCategory, setSelectedCategory] = useState<'All' | NotificationCategory>('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unread' | 'pinned'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [liveStreamEnabled, setLiveStreamEnabled] = useState(true);
  const [lastSyncedAt, setLastSyncedAt] = useState<string>(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  );
  const [streamPoolIndex, setStreamPoolIndex] = useState(0);
  const [composerOpen, setComposerOpen] = useState(false);

  // Broadcast form state for authorized roles
  const [newTitle, setNewTitle] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [newCategory, setNewCategory] = useState<NotificationCategory>('Academic');
  const [newPriority, setNewPriority] = useState<NotificationPriority>('normal');
  const [newDeadline, setNewDeadline] = useState('');
  const [broadcastFeedback, setBroadcastFeedback] = useState<string | null>(null);

  const canBroadcast = BROADCAST_AUTHORIZED_ROLES.includes(role);

  // Filter notifications relevant to current user role
  const roleScopedNotifications = useMemo(() => {
    return notifications.filter(
      (n) => !n.targetRoles || n.targetRoles.length === 0 || n.targetRoles.includes(role)
    );
  }, [notifications, role]);

  // Real-time live campus feed simulation
  useEffect(() => {
    if (!liveStreamEnabled) return;

    const interval = setInterval(() => {
      setLastSyncedAt(
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      );
    }, 15000);

    return () => clearInterval(interval);
  }, [liveStreamEnabled]);

  const handleSyncNow = () => {
    setLastSyncedAt(
      new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    );

    if (streamPoolIndex < LIVE_INCOMING_STREAM_POOL.length) {
      addNotification(LIVE_INCOMING_STREAM_POOL[streamPoolIndex]);
      setStreamPoolIndex((prev) => prev + 1);
      return;
    }

    // Also surface real live state check (e.g., low attendance subject or pending assignment)
    const lowAttendance = attendance.find((a) => a.percentage < 75);
    const pendingAssignment = assignments.find((a) => a.status === 'pending');

    if (lowAttendance) {
      addNotification({
        title: `Live Attendance Check: ${lowAttendance.subjectCode} at ${lowAttendance.percentage}%`,
        message: `${lowAttendance.subjectName} requires attention to stay above the 75.00% threshold.`,
        category: 'Alert',
        priority: 'urgent',
        source: 'Automated Academic Monitor',
        targetRoles: ['student', 'faculty', 'parent'],
        actionTab: 'dashboard',
        actionLabel: 'View Attendance',
      });
    } else if (pendingAssignment) {
      addNotification({
        title: `Upcoming Submission: ${pendingAssignment.title}`,
        message: `${pendingAssignment.subject} (${pendingAssignment.subjectCode}) is still pending submission.`,
        category: 'Deadline',
        priority: 'high',
        deadline: pendingAssignment.dueDate,
        source: 'LMS Deadline Tracker',
        targetRoles: ['student', 'faculty'],
        actionTab: 'lms',
        actionLabel: 'Open LMS Portal',
      });
    }
  };

  const handlePublishAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newMessage.trim()) return;

    addNotification({
      title: newTitle.trim(),
      message: newMessage.trim(),
      category: newCategory,
      priority: newPriority,
      deadline: newDeadline.trim() || undefined,
      source: `${user?.name || 'Campus Staff'} · ${role.replace('_', ' ')}`,
    });

    setNewTitle('');
    setNewMessage('');
    setNewDeadline('');
    setNewPriority('normal');
    setComposerOpen(false);
    setBroadcastFeedback('Alert published to live campus feed.');
    setTimeout(() => setBroadcastFeedback(null), 3500);
  };

  const filteredNotifications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return [...roleScopedNotifications]
      .sort((a, b) => {
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        return new Date(b.createdAtIso).getTime() - new Date(a.createdAtIso).getTime();
      })
      .filter((item) => {
        if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
        if (statusFilter === 'unread' && item.isRead) return false;
        if (statusFilter === 'pinned' && !item.isPinned) return false;
        if (query) {
          const matchesText =
            item.title.toLowerCase().includes(query) ||
            item.message.toLowerCase().includes(query) ||
            item.source.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query);
          if (!matchesText) return false;
        }
        return true;
      });
  }, [roleScopedNotifications, selectedCategory, statusFilter, searchQuery]);

  const unreadCount = roleScopedNotifications.filter((n) => !n.isRead).length;
  const deadlineCount = roleScopedNotifications.filter(
    (n) => n.category === 'Deadline' || Boolean(n.deadline)
  ).length;
  const urgentCount = roleScopedNotifications.filter(
    (n) => n.priority === 'urgent' && !n.isRead
  ).length;
  const pinnedCount = roleScopedNotifications.filter((n) => n.isPinned).length;

  const resetFilters = () => {
    setSelectedCategory('All');
    setStatusFilter('all');
    setSearchQuery('');
  };

  const getPriorityIndicator = (priority: NotificationPriority) => {
    switch (priority) {
      case 'urgent':
        return {
          label: 'Urgent Alert',
          textClass: 'text-rose-600 dark:text-rose-400',
          icon: AlertTriangle,
        };
      case 'high':
        return {
          label: 'High Priority',
          textClass: 'text-amber-600 dark:text-amber-400',
          icon: CalendarClock,
        };
      default:
        return {
          label: 'Standard Notice',
          textClass: 'text-slate-500 dark:text-slate-400',
          icon: Bell,
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-medium text-indigo-600 dark:text-indigo-400">
            <span>Campus Operations Center</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Last synced {lastSyncedAt}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Campus Updates, Deadlines & Alerts
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Real-time academic deadlines, attendance alerts, placement drives, and administrative notices tailored for your active role.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setLiveStreamEnabled((prev) => !prev)}
            className={`px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
              liveStreamEnabled
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            <span>{liveStreamEnabled ? 'Live Feed On' : 'Live Feed Paused'}</span>
          </button>

          <button
            type="button"
            onClick={handleSyncNow}
            className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Check Updates</span>
          </button>

          {unreadCount > 0 && (
            <button
              type="button"
              onClick={markAllNotificationsRead}
              className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>Mark All Read</span>
            </button>
          )}

          {canBroadcast && (
            <button
              type="button"
              onClick={() => setComposerOpen((prev) => !prev)}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              {composerOpen ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              <span>{composerOpen ? 'Close Composer' : 'Broadcast Alert'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Feedback Banner */}
      {broadcastFeedback && (
        <div
          role="status"
          className="px-4 py-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs font-medium flex items-center justify-between"
        >
          <span className="flex items-center gap-2">
            <Check className="w-4 h-4" />
            {broadcastFeedback}
          </span>
          <button
            type="button"
            onClick={() => setBroadcastFeedback(null)}
            className="text-emerald-700 dark:text-emerald-300 hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Broadcast Composer (Authorized Staff / Admin Only) */}
      {canBroadcast && composerOpen && (
        <form
          onSubmit={handlePublishAlert}
          className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                Publish Real-Time Campus Alert
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Dispatches immediately to authorized Campus OS portals.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Alert Headline
              </label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Lab Assessment Rescheduled to Room 402"
                className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Category
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as NotificationCategory)}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Academic">Academic</option>
                <option value="Deadline">Deadline</option>
                <option value="Alert">Alert</option>
                <option value="Placement">Placement</option>
                <option value="Finance">Finance</option>
                <option value="Campus">Campus</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Priority Level
              </label>
              <select
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value as NotificationPriority)}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="normal">Standard Notice</option>
                <option value="high">High Priority</option>
                <option value="urgent">Urgent Alert</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Message Details
              </label>
              <textarea
                rows={2}
                required
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Provide clear instructions, affected batches, or location changes..."
                className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Deadline (Optional)
              </label>
              <input
                type="text"
                value={newDeadline}
                onChange={(e) => setNewDeadline(e.target.value)}
                placeholder="YYYY-MM-DD HH:MM"
                className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={() => setComposerOpen(false)}
              className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Publish Alert</span>
            </button>
          </div>
        </form>
      )}

      {/* 4-Column Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Unread Updates</div>
          <div className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
            {unreadCount}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Requiring review
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Urgent Alerts</div>
          <div className="mt-1.5 text-2xl font-bold text-rose-600 dark:text-rose-400 font-mono tabular-nums">
            {urgentCount}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Immediate action items
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Active Deadlines</div>
          <div className="mt-1.5 text-2xl font-bold text-amber-600 dark:text-amber-400 font-mono tabular-nums">
            {deadlineCount}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Scheduled cutoffs
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Pinned Notices</div>
          <div className="mt-1.5 text-2xl font-bold text-indigo-600 dark:text-indigo-400 font-mono tabular-nums">
            {pinnedCount}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Bookmarked for reference
          </div>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Category Segmented Controls */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              const count =
                category === 'All'
                  ? roleScopedNotifications.length
                  : roleScopedNotifications.filter((n) => n.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                    isActive
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>

          {/* Search & Status Segmented Toggle */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
              {(['all', 'unread', 'pinned'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1 rounded-md text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 ${
                    statusFilter === status
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <div className="relative min-w-[220px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search alerts or sources..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
        {filteredNotifications.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 mx-auto">
              <Bell className="w-6 h-6" />
            </div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              No matching updates or alerts
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
              Adjust your category filter or search terms, or check for new campus notifications.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>
        ) : (
          filteredNotifications.map((item) => {
            const priorityMeta = getPriorityIndicator(item.priority);
            const PriorityIcon = priorityMeta.icon;

            return (
              <article
                key={item.id}
                className={`p-5 sm:p-6 transition-colors ${
                  item.isRead
                    ? 'bg-white dark:bg-slate-900'
                    : 'bg-indigo-50/40 dark:bg-indigo-950/20'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-2 max-w-3xl">
                    {/* Clean unboxed metadata row */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${priorityMeta.textClass}`}
                      >
                        <PriorityIcon className="w-3.5 h-3.5" />
                        <span>{priorityMeta.label}</span>
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-slate-700 dark:text-slate-300">
                        {item.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.source}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.timestamp}</span>
                      {!item.isRead && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                            Unread
                          </span>
                        </>
                      )}
                      {item.isPinned && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-amber-600 dark:text-amber-400">
                            Pinned
                          </span>
                        </>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white leading-snug">
                      {item.title}
                    </h3>

                    {/* Message */}
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.message}
                    </p>

                    {/* Deadline line */}
                    {item.deadline && (
                      <div className="flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-300 pt-0.5 tabular-nums">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Deadline:</span>
                        <span className="font-mono">{item.deadline}</span>
                      </div>
                    )}
                  </div>

                  {/* Interactive Actions */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {item.actionTab && onNavigate && (
                      <button
                        type="button"
                        onClick={() => {
                          if (!item.isRead) markNotificationRead(item.id);
                          onNavigate(item.actionTab!);
                        }}
                        className="px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                      >
                        <span>{item.actionLabel || 'Open Portal'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        item.isRead
                          ? markNotificationUnread(item.id)
                          : markNotificationRead(item.id)
                      }
                      className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                    >
                      {item.isRead ? 'Mark Unread' : 'Mark Read'}
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleNotificationPin(item.id)}
                      aria-label={item.isPinned ? 'Unpin notification' : 'Pin notification'}
                      title={item.isPinned ? 'Unpin' : 'Pin'}
                      className={`p-2 rounded-lg border transition-colors ${
                        item.isPinned
                          ? 'border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400'
                          : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Pin className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => dismissNotification(item.id)}
                      aria-label="Dismiss notification"
                      title="Dismiss"
                      className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
};
