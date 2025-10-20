import { useState, useImperativeHandle, forwardRef } from 'react';
import { Menu, X, LayoutDashboard, MessageSquare, BookOpen, Users, UserCircle, Settings, HelpCircle, Mail, Clock, ListChecks, LogOut } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from './ui/sheet';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { AgentProfile, MetricsState } from '../App';

interface MobileNavProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  agentStatus: string;
  onStatusChange: (status: string) => void;
  agentProfile: AgentProfile;
  unreadCount: number;
  metrics: MetricsState;
  onLogout: () => void;
  hideHeader?: boolean;
}

export interface MobileNavHandle {
  openMenu: () => void;
}

const statusColors = {
  Available: 'bg-emerald-500',
  Busy: 'bg-orange-500',
  Break: 'bg-pink-500',
  Crak: 'bg-slate-500',
  Offline: 'bg-gray-400',
};

export const MobileNav = forwardRef<MobileNavHandle, MobileNavProps>(({
  currentPage,
  onNavigate,
  agentStatus,
  onStatusChange,
  agentProfile,
  unreadCount,
  metrics,
  onLogout,
  hideHeader = false,
}, ref) => {
  const [open, setOpen] = useState(false);

  // Expose openMenu method to parent
  useImperativeHandle(ref, () => ({
    openMenu: () => setOpen(true),
  }));

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'chat', label: 'Messages', icon: MessageSquare, badge: unreadCount },
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'workqueue', label: 'Work Queue', icon: ListChecks },
    { id: 'timetracking', label: 'Time Tracking', icon: Clock },
  ];

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setOpen(false);
  };

  const handleStatusChange = (status: string) => {
    onStatusChange(status);
  };

  const handleLogout = () => {
    setOpen(false);
    onLogout();
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <>
      {/* Sheet Menu - Always available */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-80 p-0 bg-white dark:bg-gray-950" aria-describedby={undefined}>
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <SheetDescription className="sr-only">
              Access navigation, status settings, and account options
            </SheetDescription>
            <div className="flex flex-col h-full">
              {/* Header with Close Button */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
                <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Menu</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setOpen(false)}
                  className="h-8 w-8"
                >
                  <X className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </Button>
              </div>

              {/* Agent Profile */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center gap-3 mb-3">
                  <Avatar className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600">
                    {agentProfile.profilePicture ? (
                      <AvatarImage src={agentProfile.profilePicture} alt={`${agentProfile.firstName} ${agentProfile.lastName}`} />
                    ) : (
                      <AvatarFallback className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white">
                        {agentProfile.firstName.charAt(0)}{agentProfile.lastName.charAt(0)}
                      </AvatarFallback>
                    )}
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100 truncate">
                      {agentProfile.firstName} {agentProfile.lastName}
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                      {agentProfile.jobTitle}
                    </p>
                  </div>
                </div>

                {/* Status Selection */}
                <div className="grid grid-cols-3 gap-2">
                  {['Available', 'Busy', 'Break'].map((status) => (
                    <button
                      key={status}
                      onClick={() => handleStatusChange(status)}
                      disabled={agentStatus === status}
                      className={`px-2 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        agentStatus === status
                          ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 cursor-not-allowed'
                          : 'bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      <div className="flex items-center justify-center gap-1">
                        <div className={`w-2 h-2 rounded-full ${statusColors[status as keyof typeof statusColors]}`} />
                        <span>{status}</span>
                      </div>
                    </button>
                  ))}
                  {['Crak', 'Offline'].map((status) => (
                    <button
                      key={status}
                      onClick={() => handleStatusChange(status)}
                      disabled={agentStatus === status}
                      className={`px-2 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        agentStatus === status
                          ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 cursor-not-allowed'
                          : 'bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      <div className="flex items-center justify-center gap-1">
                        <div className={`w-2 h-2 rounded-full ${statusColors[status as keyof typeof statusColors]}`} />
                        <span>{status}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-800">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-xl p-3">
                    <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">Time Logged</div>
                    <div className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                      {formatTime(metrics.timeLoggedIn)}
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-xl p-3">
                    <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">Calls Today</div>
                    <div className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                      {metrics.callsHandledToday}
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation Items */}
              <div className="flex-1 overflow-y-auto py-2">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavigate(item.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/30 dark:to-indigo-900/30 text-purple-700 dark:text-purple-300'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900'
                      }`}
                    >
                      <Icon className={`w-5 h-5 ${isActive ? 'text-purple-600 dark:text-purple-400' : ''}`} />
                      <span className="flex-1 text-left text-sm font-medium">{item.label}</span>
                      {item.badge !== undefined && item.badge > 0 && (
                        <Badge className="bg-red-500 text-white text-xs h-5 min-w-[20px] flex items-center justify-center">
                          {item.badge}
                        </Badge>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Bottom Actions */}
              <div className="border-t border-gray-200 dark:border-gray-800 p-2">
                <button
                  onClick={() => handleNavigate('profile')}
                  className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 rounded-lg transition-colors"
                >
                  <UserCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">Profile</span>
                </button>
                <button
                  onClick={() => handleNavigate('settings')}
                  className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 rounded-lg transition-colors"
                >
                  <Settings className="w-5 h-5" />
                  <span className="text-sm font-medium">Settings</span>
                </button>
                <button
                  onClick={() => handleNavigate('help')}
                  className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 rounded-lg transition-colors"
                >
                  <HelpCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">Help</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="text-sm font-medium">Logout</span>
                </button>
              </div>
            </div>
        </SheetContent>
      </Sheet>

      {/* Mobile Header - Hidden when hideHeader prop is true */}
      {!hideHeader && (
        <>
          <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 px-4 py-3 flex items-center justify-between shadow-sm">
            {/* Hamburger Menu Button */}
            <Button variant="ghost" size="icon" className="h-10 w-10" onClick={() => setOpen(true)}>
              <Menu className="h-6 w-6 text-gray-700 dark:text-gray-300" />
            </Button>

            {/* App Logo/Title */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="font-semibold text-gray-800 dark:text-gray-100">Agent Wallboard</span>
            </div>

            {/* Status Indicator */}
            <div className="flex items-center gap-2">
              <div className={`w-2.5 h-2.5 rounded-full ${statusColors[agentStatus as keyof typeof statusColors]}`} />
            </div>
          </div>

          {/* Spacer to prevent content from being hidden under fixed header */}
          <div className="md:hidden h-[57px]" />
        </>
      )}
    </>
  );
});

MobileNav.displayName = 'MobileNav';
