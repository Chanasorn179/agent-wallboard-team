import { useState, useEffect } from 'react';
import { Phone, MessageSquare, Bell } from 'lucide-react';
import { Header } from './Header';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { AgentProfile, MetricsState } from '../App';
import { toast } from 'sonner';

interface DashboardProps {
  onLogout: () => void;
  onNavigate: (page: string) => void;
  agentProfile: AgentProfile;
  metrics: MetricsState;
  onEndCall: () => void;
  onStartCall: () => void;
}

export function Dashboard({ onLogout, onNavigate, agentProfile, metrics, onEndCall, onStartCall }: DashboardProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hrs > 0) {
      return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const formatTimeHMS = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    onEndCall();
    toast.success('Call ended successfully');
  };

  const handleTransfer = () => {
    toast.info('Transfer initiated - Please select an agent or department');
  };

  const handleStartCall = () => {
    onStartCall();
    toast.success('Call started with customer');
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-950 dark:to-gray-900">
      <div className="flex-shrink-0 p-4 sm:p-6 lg:p-8 pb-0">
        <Header title="Agent Desktop" onLogout={onLogout} onNavigate={onNavigate} agentProfile={agentProfile} />
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 pt-4 sm:pt-6">

      {/* Real-Time Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
        <Card className="p-3 sm:p-4 bg-white dark:bg-gray-900 border-0 shadow-sm dark:shadow-gray-800/50">
          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">Calls Handled Today:</div>
          <div className="text-xl sm:text-2xl text-gray-800 dark:text-gray-100">{metrics.callsHandledToday}</div>
        </Card>
        
        <Card className="p-3 sm:p-4 bg-white dark:bg-gray-900 border-0 shadow-sm dark:shadow-gray-800/50">
          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">Avg. Handle Time (AHT):</div>
          <div className="text-xl sm:text-2xl text-gray-800 dark:text-gray-100">{formatTime(metrics.avgHandleTime)}</div>
        </Card>
        
        <Card className="p-3 sm:p-4 bg-white dark:bg-gray-900 border-0 shadow-sm dark:shadow-gray-800/50">
          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">Queue Backlog:</div>
          <div className="text-xl sm:text-2xl text-gray-800 dark:text-gray-100">{metrics.queueBacklog}</div>
        </Card>
        
        <Card className="p-3 sm:p-4 bg-white dark:bg-gray-900 border-0 shadow-sm dark:shadow-gray-800/50">
          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">Time Backlog:</div>
          <div className="text-xl sm:text-2xl text-gray-800 dark:text-gray-100">{formatTime(metrics.timeBacklog)}</div>
        </Card>
      </div>

      {/* Time Logged In and Current Time */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
        <Card className="p-3 sm:p-4 bg-white dark:bg-gray-900 border-0 shadow-sm dark:shadow-gray-800/50">
          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">Time Logged In:</div>
          <div className="text-xl sm:text-2xl text-gray-800 dark:text-gray-100">{formatTimeHMS(metrics.timeLoggedIn)}</div>
        </Card>
        
        <Card className="p-3 sm:p-4 bg-white dark:bg-gray-900 border-0 shadow-sm dark:shadow-gray-800/50">
          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">Current Time:</div>
          <div className="text-xl sm:text-2xl text-gray-800 dark:text-gray-100">
            {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
        {/* Active Call Card */}
        {metrics.isCallActive ? (
          <Card className="p-4 sm:p-6 bg-white dark:bg-gray-900 border-0 shadow-sm dark:shadow-gray-800/50 hover:shadow-md dark:hover:shadow-gray-700/50 transition-shadow">
            <div className="flex items-center gap-3 mb-4 sm:mb-5">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="text-gray-800 dark:text-gray-100 truncate">
                  Active Call with {metrics.callingName || 'Customer'}
                  {metrics.isGroupCall && (
                    <Badge className="ml-2 bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 text-xs">
                      Group
                    </Badge>
                  )}
                </h3>
                <p className="text-blue-600 dark:text-blue-400 text-sm">({formatTime(metrics.callDuration)})</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <Button 
                onClick={handleEndCall}
                className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white shadow-sm min-h-[44px]"
              >
                End Call
              </Button>
              <Button 
                onClick={handleTransfer}
                className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white shadow-sm min-h-[44px]"
              >
                Transfer
              </Button>
            </div>
          </Card>
        ) : (
          <Card className="p-4 sm:p-6 bg-white dark:bg-gray-900 border-0 shadow-sm dark:shadow-gray-800/50 hover:shadow-md dark:hover:shadow-gray-700/50 transition-shadow">
            <div className="flex items-center gap-3 mb-4 sm:mb-5">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 dark:text-gray-500" />
              </div>
              <div>
                <h3 className="text-gray-800 dark:text-gray-100">No Active Calls</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Ready for next customer</p>
              </div>
            </div>
            <Button 
              onClick={handleStartCall}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-sm min-h-[44px]"
            >
              <Phone className="w-4 h-4 mr-2" />
              Start New Call
            </Button>
          </Card>
        )}

        {/* Upcoming Reminders */}
        <Card className="p-4 sm:p-6 bg-white dark:bg-gray-900 border-0 shadow-sm dark:shadow-gray-800/50 hover:shadow-md dark:hover:shadow-gray-700/50 transition-shadow">
          <h3 className="text-gray-800 dark:text-gray-100 mb-3 sm:mb-4">Upcoming Reminders/Tasks:</h3>
          <ul className="space-y-2 sm:space-y-3">
            <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300 bg-purple-50 dark:bg-purple-900/20 p-2 sm:p-3 rounded-lg text-sm sm:text-base">
              <span className="w-2 h-2 bg-purple-500 rounded-full flex-shrink-0"></span>
              <span>Follow-up with Sarah (10 AM)</span>
            </li>
          </ul>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="mb-4 sm:mb-6">
        <h2 className="text-gray-800 dark:text-gray-100 mb-3 sm:mb-4">Today's Recent Activity</h2>
        
        <div className="space-y-2 sm:space-y-3">
          {/* Call Activity */}
          <Card className="p-4 sm:p-5 bg-white dark:bg-gray-900 border-0 shadow-sm dark:shadow-gray-800/50 hover:shadow-md dark:hover:shadow-gray-700/50 transition-shadow">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-gray-800 dark:text-gray-100 truncate">Call with Alice</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">09:30 AM</p>
                </div>
                <Badge className="hidden sm:inline-flex bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 border-0 text-xs">
                  Resolved
                </Badge>
              </div>
              <MessageSquare className="w-5 h-5 text-blue-400 cursor-pointer hover:text-blue-600 dark:hover:text-blue-300 transition-colors flex-shrink-0" />
            </div>
          </Card>

          {/* Chat Activity */}
          <Card className="p-4 sm:p-5 bg-white dark:bg-gray-900 border-0 shadow-sm dark:shadow-gray-800/50 hover:shadow-md dark:hover:shadow-gray-700/50 transition-shadow">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                  <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-gray-800 dark:text-gray-100 truncate">Chat with Bob</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">09:15 AM</p>
                </div>
                <Badge className="hidden sm:inline-flex bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/30 border-0 text-xs">
                  Escalated
                </Badge>
              </div>
              <Bell className="w-5 h-5 text-orange-400 cursor-pointer hover:text-orange-600 dark:hover:text-orange-300 transition-colors flex-shrink-0" />
            </div>
          </Card>
        </div>
      </div>

      {/* Critical Alert */}
      <Card className="p-4 sm:p-6 bg-gradient-to-r from-red-500 to-rose-500 border-0 text-white shadow-md">
        <div className="flex items-start gap-3">
          <Bell className="w-5 h-5 sm:w-6 sm:h-6 mt-1 flex-shrink-0" />
          <div className="min-w-0">
            <h3 className="mb-1 text-sm sm:text-base">Critical System Alert: Network Issue in Region 3</h3>
            <p className="text-xs sm:text-sm opacity-90">New message from Supervisor Mark</p>
          </div>
        </div>
      </Card>
      </div>
    </div>
  );
}
