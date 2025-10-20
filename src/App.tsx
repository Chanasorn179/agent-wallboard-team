import { useState, useEffect, useRef } from 'react';
import { LoginPage } from './components/LoginPage';
import { Sidebar } from './components/Sidebar';
import { MobileNav, MobileNavHandle } from './components/MobileNav';
import { Dashboard } from './components/Dashboard';
import { Chat } from './components/Chat';
import { KnowledgeBase } from './components/KnowledgeBase';
import { Settings } from './components/Settings';
import { Profile } from './components/Profile';
import { Help } from './components/Help';
import { Contact } from './components/Contact';
import { Customers } from './components/Customers';
import { TimeTracking, Activity } from './components/TimeTracking';
import { WorkQueue } from './components/WorkQueue';
import { TeamOverlay } from './components/TeamOverlay';
import { UserInfo } from './components/UserInfo';
import { Toaster } from './components/Toaster';

export interface AgentProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  jobTitle: string;
  bio: string;
  joinDate: string;
  profilePicture?: string;
}

export interface MetricsState {
  callsHandledToday: number;
  avgHandleTime: number;
  queueBacklog: number;
  timeBacklog: number;
  timeLoggedIn: number;
  callDuration: number;
  isCallActive: boolean;
  callingName?: string;
  isGroupCall?: boolean;
}

export default function App() {
  const mobileNavRef = useRef<MobileNavHandle>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [previousPage, setPreviousPage] = useState('dashboard');
  const [agentStatus, setAgentStatus] = useState('Break');
  const [darkMode, setDarkMode] = useState(false);
  const [unreadCount, setUnreadCount] = useState(3);
  const [selectedUserData, setSelectedUserData] = useState<any>(null);
  const [initialChatContact, setInitialChatContact] = useState<string | undefined>(undefined);
  const [agentProfile, setAgentProfile] = useState<AgentProfile>({
    firstName: 'Agent',
    lastName: 'Smith',
    email: 'agent.ag001@company.com',
    phone: '+1 (555) 123-4567',
    location: 'New York, USA',
    jobTitle: 'Customer Support Specialist',
    bio: 'Experienced customer support specialist with a passion for helping customers solve their problems. Dedicated to providing excellent service and maintaining high customer satisfaction ratings.',
    joinDate: 'Jan 2023',
  });

  // Shared metrics state
  const [metrics, setMetrics] = useState<MetricsState>({
    callsHandledToday: 42,
    avgHandleTime: 195, // in seconds (03:15)
    queueBacklog: 3,
    timeBacklog: 0,
    timeLoggedIn: 16212, // in seconds (04:30:12)
    callDuration: 0,
    isCallActive: false,
  });

  // Activity tracking state with demo data (yesterday and today)
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  
  const [activities, setActivities] = useState<Activity[]>([
    {
      id: 'demo-1',
      type: 'call',
      title: 'Handled customer support calls',
      description: 'Handled customer support calls',
      startTime: new Date(yesterday.setHours(9, 0, 0, 0)),
      endTime: new Date(yesterday.setHours(12, 30, 0, 0)),
      ticketCount: 18,
    },
    {
      id: 'demo-2',
      type: 'break',
      title: 'Lunch break',
      description: 'Lunch break',
      startTime: new Date(yesterday.setHours(12, 30, 0, 0)),
      endTime: new Date(yesterday.setHours(13, 0, 0, 0)),
      ticketCount: 0,
    },
  ]);
  const [currentActivity, setCurrentActivity] = useState<Activity | null>(null);
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [sessionDuration, setSessionDuration] = useState(0);

  // Apply dark mode class to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Update time logged in every second when logged in
  useEffect(() => {
    if (isLoggedIn) {
      const timer = setInterval(() => {
        setMetrics(prev => ({ ...prev, timeLoggedIn: prev.timeLoggedIn + 1 }));
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isLoggedIn]);

  // Update call duration if call is active
  useEffect(() => {
    if (metrics.isCallActive) {
      const timer = setInterval(() => {
        setMetrics(prev => ({ ...prev, callDuration: prev.callDuration + 1 }));
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [metrics.isCallActive]);

  // Update session duration if session is active
  useEffect(() => {
    if (isSessionActive) {
      const timer = setInterval(() => {
        setSessionDuration(prev => prev + 1);
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isSessionActive]);

  const handleUnreadCountChange = (count: number) => {
    setUnreadCount(count);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('dashboard');
    setAgentStatus('Break');
  };

  const handleNavigate = (page: string, contactName?: string) => {
    if (page !== 'userinfo') {
      setPreviousPage(currentPage);
    }
    // Set initial chat contact if navigating to chat with a contact name
    if (page === 'chat') {
      setInitialChatContact(contactName);
    } else {
      // Clear it when navigating away from chat
      setInitialChatContact(undefined);
    }
    setCurrentPage(page);
  };

  const handleViewUserInfo = (userData: any) => {
    setSelectedUserData(userData);
    setPreviousPage(currentPage);
    setCurrentPage('userinfo');
  };

  const handleBackFromUserInfo = () => {
    setCurrentPage(previousPage);
    setSelectedUserData(null);
  };

  const handleProfileUpdate = (profile: AgentProfile) => {
    setAgentProfile(profile);
  };

  const handleDarkModeToggle = (enabled: boolean) => {
    setDarkMode(enabled);
  };

  // Activity tracking functions
  const startActivity = (type: Activity['type'], title: string, description: string) => {
    // End current activity if one exists
    if (currentActivity) {
      endActivity();
    }

    const newActivity: Activity = {
      id: `activity-${Date.now()}`,
      type,
      title,
      description,
      startTime: new Date(),
      endTime: null,
      ticketCount: 0,
    };

    setCurrentActivity(newActivity);
  };

  const endActivity = () => {
    if (!currentActivity) return;

    const completedActivity: Activity = {
      ...currentActivity,
      endTime: new Date(),
    };

    setActivities(prev => [completedActivity, ...prev]);
    setCurrentActivity(null);
  };

  const updateActivityTickets = (count: number) => {
    if (currentActivity) {
      setCurrentActivity(prev => prev ? { ...prev, ticketCount: (prev.ticketCount || 0) + count } : null);
    }
  };

  // Track status changes as activities
  useEffect(() => {
    if (!isLoggedIn) return;

    switch (agentStatus) {
      case 'Available':
        // Don't automatically start an activity for Available - wait for actual work
        if (currentActivity && currentActivity.type === 'break') {
          endActivity();
        }
        break;
      case 'Break':
      case 'Crak':
        startActivity('break', `${agentStatus} Time`, `Taking a ${agentStatus.toLowerCase()}`);
        break;
      case 'Offline':
        if (currentActivity) {
          endActivity();
        }
        break;
    }
  }, [agentStatus, isLoggedIn]);

  const handleStartCall = (contactName?: string, isGroup?: boolean) => {
    setMetrics(prev => ({
      ...prev,
      isCallActive: true,
      callDuration: 0,
      callingName: contactName || 'Customer',
      isGroupCall: isGroup || false,
    }));

    // Start call activity
    const callTitle = isGroup ? 'Group call session' : 'Customer support calls';
    const callDesc = isGroup 
      ? `Group call with multiple participants`
      : `Handling customer support call${contactName ? ` with ${contactName}` : ''}`;
    startActivity('call', callTitle, callDesc);

    // Navigate to dashboard to show the call
    setCurrentPage('dashboard');
  };

  const handleEndCall = () => {
    setMetrics(prev => {
      const newCallsHandled = prev.callsHandledToday + 1;
      const totalTime = prev.avgHandleTime * (prev.callsHandledToday - 1) + prev.callDuration;
      const newAvgHandleTime = Math.floor(totalTime / newCallsHandled);
      
      return {
        ...prev,
        isCallActive: false,
        callsHandledToday: newCallsHandled,
        avgHandleTime: newAvgHandleTime,
        callingName: undefined,
        isGroupCall: false,
      };
    });

    // Update ticket count and end call activity
    updateActivityTickets(1);
    endActivity();
  };

  const handleQueueUpdate = (queueCount: number, timeBacklog: number) => {
    setMetrics(prev => ({
      ...prev,
      queueBacklog: queueCount,
      timeBacklog: timeBacklog,
    }));
  };

  const handleOpenMobileMenu = () => {
    mobileNavRef.current?.openMenu();
  };

  const handleAddActivity = (activity: Activity) => {
    setActivities(prev => [activity, ...prev]);
  };

  const handleStartSession = () => {
    setIsSessionActive(true);
    setSessionDuration(0);
    startActivity('call', 'Work session', 'Active work session');
  };

  const handleEndSession = () => {
    setIsSessionActive(false);
    endActivity();
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onLogout={handleLogout} onNavigate={handleNavigate} agentProfile={agentProfile} metrics={metrics} onEndCall={handleEndCall} onStartCall={handleStartCall} />;
      case 'chat':
        return <Chat onUnreadCountChange={handleUnreadCountChange} onViewUserInfo={handleViewUserInfo} initialContactName={initialChatContact} onStartCall={handleStartCall} onOpenMobileMenu={handleOpenMobileMenu} />;
      case 'knowledge':
        return <KnowledgeBase onLogout={handleLogout} onNavigate={handleNavigate} agentProfile={agentProfile} />;
      case 'team':
        return <TeamOverlay onLogout={handleLogout} onNavigate={handleNavigate} agentProfile={agentProfile} onViewUserInfo={handleViewUserInfo} />;
      case 'userinfo':
        return selectedUserData ? (
          <UserInfo 
            onLogout={handleLogout} 
            onNavigate={handleNavigate} 
            agentProfile={agentProfile} 
            userData={selectedUserData}
            onBack={handleBackFromUserInfo}
          />
        ) : null;
      case 'settings':
        return <Settings onLogout={handleLogout} onNavigate={handleNavigate} agentProfile={agentProfile} onProfileUpdate={handleProfileUpdate} darkMode={darkMode} onDarkModeToggle={handleDarkModeToggle} />;
      case 'profile':
        return <Profile onLogout={handleLogout} onNavigate={handleNavigate} agentProfile={agentProfile} onProfileUpdate={handleProfileUpdate} />;
      case 'help':
        return <Help onLogout={handleLogout} onNavigate={handleNavigate} agentProfile={agentProfile} />;
      case 'contact':
        return <Contact onLogout={handleLogout} onNavigate={handleNavigate} agentProfile={agentProfile} />;
      case 'customers':
        return <Customers onLogout={handleLogout} onNavigate={handleNavigate} agentProfile={agentProfile} />;
      case 'timetracking':
        return <TimeTracking 
          onLogout={handleLogout} 
          onNavigate={handleNavigate} 
          agentProfile={agentProfile}
          activities={activities}
          onAddActivity={handleAddActivity}
          onStartSession={handleStartSession}
          onEndSession={handleEndSession}
          isSessionActive={isSessionActive}
          sessionDuration={sessionDuration}
        />;
      case 'workqueue':
        return <WorkQueue onLogout={handleLogout} onNavigate={handleNavigate} agentProfile={agentProfile} onQueueUpdate={handleQueueUpdate} />;
      default:
        return <Dashboard onLogout={handleLogout} onNavigate={handleNavigate} agentProfile={agentProfile} metrics={metrics} onEndCall={handleEndCall} onStartCall={handleStartCall} />;
    }
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <>
      <div className="flex h-screen overflow-hidden bg-background">
        {/* Mobile Navigation - visible only on mobile */}
        <MobileNav
          ref={mobileNavRef}
          currentPage={currentPage}
          onNavigate={handleNavigate}
          agentStatus={agentStatus}
          onStatusChange={setAgentStatus}
          agentProfile={agentProfile}
          unreadCount={unreadCount}
          metrics={metrics}
          onLogout={handleLogout}
          hideHeader={currentPage === 'chat'}
        />
        
        {/* Sidebar - hidden on mobile, visible on tablet and up */}
        <div className="hidden md:block">
          <Sidebar
            currentPage={currentPage}
            onNavigate={handleNavigate}
            agentStatus={agentStatus}
            onStatusChange={setAgentStatus}
            agentProfile={agentProfile}
            unreadCount={unreadCount}
            metrics={metrics}
          />
        </div>
        {renderPage()}
      </div>
      <Toaster />
    </>
  );
}
