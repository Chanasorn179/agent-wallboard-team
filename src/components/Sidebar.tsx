import { LayoutGrid, MessageSquare, BookOpen, Briefcase } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { AgentProfile, MetricsState } from '../App';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  agentStatus: string;
  onStatusChange: (status: string) => void;
  agentProfile: AgentProfile;
  unreadCount: number;
  metrics: MetricsState;
}

export function Sidebar({ currentPage, onNavigate, agentStatus, onStatusChange, agentProfile, unreadCount, metrics }: SidebarProps) {
  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const formatAHT = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const statusButtons = [
    { label: 'Available', color: 'bg-emerald-500 hover:bg-emerald-600' },
    { label: 'Busy', color: 'bg-orange-500 hover:bg-orange-600' },
    { label: 'Break', color: 'bg-pink-500 hover:bg-pink-600' },
    { label: 'Crak', color: 'bg-slate-500 hover:bg-slate-600' },
    { label: 'Offline', color: 'bg-slate-700 hover:bg-slate-800' },
  ];

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
    { id: 'chat', label: 'Messages/Chats', icon: MessageSquare, badge: unreadCount },
    { id: 'workqueue', label: 'Work Queue', icon: Briefcase },
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen },
  ];

  const getStatusBadgeColor = () => {
    switch (agentStatus) {
      case 'Available':
        return 'bg-emerald-500 hover:bg-emerald-500';
      case 'Busy':
        return 'bg-orange-500 hover:bg-orange-500';
      case 'Break':
        return 'bg-pink-500 hover:bg-pink-500';
      case 'Crak':
        return 'bg-slate-500 hover:bg-slate-500';
      case 'Offline':
        return 'bg-slate-700 hover:bg-slate-700';
      default:
        return 'bg-pink-500 hover:bg-pink-500';
    }
  };

  const getStatusLabel = () => {
    switch (agentStatus) {
      case 'Available':
        return 'Available';
      case 'Busy':
        return 'Busy';
      case 'Break':
        return 'On Break';
      case 'Crak':
        return 'On Crak';
      case 'Offline':
        return 'Offline';
      default:
        return 'On Break';
    }
  };

  return (
    <div className="w-72 bg-white dark:bg-gray-950 h-screen flex flex-col border-r border-gray-100 dark:border-gray-800 shadow-sm flex-shrink-0">
      {/* Header */}
      <div className="p-5 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <span className="text-purple-600 dark:text-purple-400">Agent Desktop</span>
        </div>
      </div>

      {/* Agent Profile */}
      <div className="p-6 flex flex-col items-center border-b border-gray-100 dark:border-gray-800">
        <Avatar className="w-24 h-24 bg-gradient-to-br from-purple-500 to-indigo-600 shadow-lg">
          {agentProfile.profilePicture ? (
            <AvatarImage src={agentProfile.profilePicture} alt={`${agentProfile.firstName} ${agentProfile.lastName}`} />
          ) : (
            <AvatarFallback className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white text-2xl">
              {agentProfile.firstName.charAt(0)}{agentProfile.lastName.charAt(0)}
            </AvatarFallback>
          )}
        </Avatar>
        <div className="mt-4 text-center">
          <p className="text-gray-800 dark:text-gray-100">{agentProfile.firstName} {agentProfile.lastName}</p>
          <Badge variant="destructive" className={`mt-2 ${getStatusBadgeColor()}`}>
            {getStatusLabel()}
          </Badge>
        </div>
      </div>

      {/* Status Buttons */}
      <div className="px-6 pt-4 pb-3 grid grid-cols-2 gap-2 border-b border-gray-100 dark:border-gray-800">
        {statusButtons.map((status) => {
          const isActive = agentStatus === status.label;
          return (
            <Button
              key={status.label}
              onClick={() => onStatusChange(status.label)}
              disabled={isActive}
              className={`${status.color} text-white h-9 transition-all ${
                isActive ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {status.label}
            </Button>
          );
        })}
      </div>

      {/* Statistics */}
      <div className="px-6 py-4 space-y-2.5 border-b border-gray-100 dark:border-gray-800">
        <div className="flex justify-between items-center">
          <span className="text-gray-600 dark:text-gray-400 text-sm">Calls Handled Today:</span>
          <span className="text-gray-800 dark:text-gray-100">{metrics.callsHandledToday}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600 dark:text-gray-400 text-sm">Avg. Handle Time (AHT):</span>
          <span className="text-gray-800 dark:text-gray-100">{formatAHT(metrics.avgHandleTime)}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600 dark:text-gray-400 text-sm">Queue Backlog:</span>
          <span className="text-gray-800 dark:text-gray-100">{metrics.queueBacklog}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600 dark:text-gray-400 text-sm">Time Backlog:</span>
          <span className="text-gray-800 dark:text-gray-100">{formatTime(metrics.timeBacklog)}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600 dark:text-gray-400 text-sm">Time Logged In:</span>
          <span className="text-gray-800 dark:text-gray-100">{formatTime(metrics.timeLoggedIn)}</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-5 py-4 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 mb-1.5 rounded-xl transition-all ${
              currentPage === item.id
                ? 'bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/30 dark:to-indigo-900/30 text-purple-600 dark:text-purple-400 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="flex-1 text-left">{item.label}</span>
            {item.badge && item.badge > 0 && (
              <Badge variant="destructive" className="bg-pink-500 hover:bg-pink-500 rounded-full w-5 h-5 flex items-center justify-center p-0 text-xs">
                {item.badge}
              </Badge>
            )}
          </button>
        ))}
      </nav>
    </div>
  );
}
