import { useState } from 'react';
import { Header } from './Header';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { AgentProfile } from '../App';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Briefcase, 
  Calendar,
  Award,
  Clock,
  MessageSquare,
  Video,
  PhoneCall,
  Star,
  TrendingUp,
  ArrowLeft
} from 'lucide-react';
import { toast } from 'sonner';

interface UserInfoProps {
  onLogout: () => void;
  onNavigate: (page: string) => void;
  agentProfile: AgentProfile;
  userData: {
    id: number;
    firstName: string;
    lastName: string;
    status: 'Available' | 'Busy' | 'Break' | 'Crak' | 'Offline';
    role: string;
    extension: string;
    email: string;
    phone: string;
    location: string;
    joinDate: string;
    currentActivity?: string;
    avatar: string;
    bio?: string;
    department?: string;
  };
  onBack: () => void;
}

export function UserInfo({ onLogout, onNavigate, agentProfile, userData, onBack }: UserInfoProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available':
        return 'bg-emerald-500 text-white';
      case 'Busy':
        return 'bg-orange-500 text-white';
      case 'Break':
        return 'bg-pink-500 text-white';
      case 'Crak':
        return 'bg-slate-500 text-white';
      case 'Offline':
        return 'bg-gray-400 text-white';
      default:
        return 'bg-gray-400 text-white';
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'Available':
        return 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-0';
      case 'Busy':
        return 'bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-0';
      case 'Break':
        return 'bg-pink-50 dark:bg-pink-900/30 text-pink-700 dark:text-pink-400 border-0';
      case 'Crak':
        return 'bg-slate-50 dark:bg-slate-900/30 text-slate-700 dark:text-slate-400 border-0';
      case 'Offline':
        return 'bg-gray-50 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400 border-0';
      default:
        return 'bg-gray-50 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400 border-0';
    }
  };

  const stats = [
    { label: 'Total Calls', value: '856', icon: PhoneCall, color: 'from-blue-500 to-indigo-600' },
    { label: 'Avg. Rating', value: '4.7', icon: Star, color: 'from-yellow-500 to-orange-500' },
    { label: 'Response Time', value: '1m 45s', icon: Clock, color: 'from-emerald-500 to-green-600' },
    { label: 'Resolution Rate', value: '91%', icon: TrendingUp, color: 'from-purple-500 to-pink-600' },
  ];

  const skills = [
    'Customer Service',
    'Technical Support',
    'Problem Solving',
    'Communication',
    'Escalation Management',
    'Product Knowledge',
  ];

  const recentActivity = [
    { time: '2 hours ago', action: 'Resolved ticket #4532', type: 'success' },
    { time: '4 hours ago', action: 'Handled customer call - 12 min', type: 'info' },
    { time: '5 hours ago', action: 'Updated knowledge base article', type: 'info' },
    { time: 'Yesterday', action: 'Completed training module', type: 'success' },
  ];

  const handleCall = () => {
    toast.info(`Calling ${userData.firstName} ${userData.lastName} (Ext: ${userData.extension})`);
  };

  const handleMessage = () => {
    toast.success(`Opening chat with ${userData.firstName} ${userData.lastName}`);
    onNavigate('chat');
  };

  const handleVideo = () => {
    toast.info(`Starting video call with ${userData.firstName} ${userData.lastName}`);
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-900 dark:to-black">
      <div className="flex-shrink-0 p-4 sm:p-8 pb-0">
        <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-8">
          <Button
            onClick={onBack}
            variant="ghost"
            size="icon"
            className="hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-gray-800 dark:text-gray-200">User Profile</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 sm:p-8 pt-4 sm:pt-6">
        <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6">
          {/* Profile Header Card */}
          <Card className="p-4 sm:p-8 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
              <Avatar className={`w-20 h-20 sm:w-24 sm:h-24 ${getStatusColor(userData.status)} shadow-lg flex-shrink-0`}>
                <AvatarFallback className={`${getStatusColor(userData.status)} text-2xl sm:text-3xl`}>
                  {userData.avatar}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 w-full text-center sm:text-left">
                <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between mb-2">
                  <div>
                    <h2 className="text-gray-800 dark:text-gray-100 mb-1">
                      {userData.firstName} {userData.lastName}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400">{userData.role}</p>
                  </div>
                  <Badge className={`${getStatusBadgeColor(userData.status)} mt-2 sm:mt-0`}>
                    {userData.status}
                  </Badge>
                </div>

                {userData.currentActivity && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {userData.currentActivity}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
                  <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-600 dark:text-gray-400">
                    <Mail className="w-4 h-4 flex-shrink-0" />
                    <span className="text-sm truncate">{userData.email}</span>
                  </div>
                  <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-600 dark:text-gray-400">
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    <span className="text-sm">{userData.phone} (Ext: {userData.extension})</span>
                  </div>
                  <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-600 dark:text-gray-400">
                    <MapPin className="w-4 h-4 flex-shrink-0" />
                    <span className="text-sm">{userData.location}</span>
                  </div>
                  <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-600 dark:text-gray-400">
                    <Calendar className="w-4 h-4 flex-shrink-0" />
                    <span className="text-sm">Joined {userData.joinDate}</span>
                  </div>
                  {userData.department && (
                    <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-600 dark:text-gray-400">
                      <Briefcase className="w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">{userData.department}</span>
                    </div>
                  )}
                </div>

                {/* Quick Actions */}
                <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                  <Button
                    onClick={handleCall}
                    disabled={userData.status === 'Offline'}
                    size="sm"
                    className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white shadow-sm disabled:opacity-50"
                  >
                    <PhoneCall className="w-4 h-4 sm:mr-2" />
                    <span className="hidden sm:inline">Call</span>
                  </Button>
                  <Button
                    onClick={handleMessage}
                    disabled={userData.status === 'Offline'}
                    variant="outline"
                    size="sm"
                    className="border-gray-200 dark:border-gray-700 disabled:opacity-50"
                  >
                    <MessageSquare className="w-4 h-4 sm:mr-2" />
                    <span className="hidden sm:inline">Message</span>
                  </Button>
                  <Button
                    onClick={handleVideo}
                    disabled={userData.status === 'Offline'}
                    variant="outline"
                    size="sm"
                    className="border-gray-200 dark:border-gray-700 disabled:opacity-50"
                  >
                    <Video className="w-4 h-4 sm:mr-2" />
                    <span className="hidden sm:inline">Video Call</span>
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {stats.map((stat, index) => (
              <Card key={index} className="p-4 sm:p-6 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
                <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <div className={`w-10 h-10 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center shadow-sm`}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl text-gray-800 dark:text-gray-100 mb-1">{stat.value}</div>
                <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* About Section */}
            {userData.bio && (
              <Card className="p-6 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
                <div className="flex items-center gap-2 mb-4">
                  <User className="w-5 h-5 text-purple-500" />
                  <h3 className="text-gray-800 dark:text-gray-100">About</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{userData.bio}</p>
              </Card>
            )}

            {/* Skills & Expertise */}
            <Card className="p-6 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-purple-500" />
                <h3 className="text-gray-800 dark:text-gray-100">Skills & Expertise</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 border-0">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>

            {/* Recent Activity */}
            <Card className="p-6 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-purple-500" />
                <h3 className="text-gray-800 dark:text-gray-100">Recent Activity</h3>
              </div>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex gap-3">
                    <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                      activity.type === 'success' ? 'bg-emerald-500' : 'bg-blue-500'
                    }`}></div>
                    <div>
                      <p className="text-gray-800 dark:text-gray-100 text-sm">{activity.action}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
