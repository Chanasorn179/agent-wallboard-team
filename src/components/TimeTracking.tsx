import { useState, useEffect } from 'react';
import { Clock, Play, Pause, Calendar, Phone, MessageSquare, Mail, Coffee, Download, Plus, TrendingUp } from 'lucide-react';
import { Header } from './Header';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { AgentProfile } from '../App';
import { toast } from 'sonner';

export interface Activity {
  id: string;
  type: 'call' | 'chat' | 'email' | 'break' | 'offline';
  title: string;
  description: string;
  startTime: Date;
  endTime: Date | null;
  ticketCount?: number;
}

interface TimeTrackingProps {
  onLogout: () => void;
  onNavigate: (page: string) => void;
  agentProfile: AgentProfile;
  activities?: Activity[];
  onAddActivity?: (activity: Activity) => void;
  onStartSession?: () => void;
  onEndSession?: () => void;
  isSessionActive?: boolean;
  sessionDuration?: number;
}

export function TimeTracking({ 
  onLogout, 
  onNavigate, 
  agentProfile, 
  activities = [],
  onAddActivity,
  onStartSession,
  onEndSession,
  isSessionActive = false,
  sessionDuration = 0,
}: TimeTrackingProps) {
  const [groupedActivities, setGroupedActivities] = useState<{ [date: string]: Activity[] }>({});
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newActivityType, setNewActivityType] = useState<Activity['type']>('call');
  const [newActivityTitle, setNewActivityTitle] = useState('');
  const [newActivityDescription, setNewActivityDescription] = useState('');
  const [newActivityDuration, setNewActivityDuration] = useState('30');
  const [newActivityTickets, setNewActivityTickets] = useState('0');

  useEffect(() => {
    // Group activities by date
    const grouped: { [date: string]: Activity[] } = {};
    
    activities.forEach((activity) => {
      const date = activity.startTime.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
      
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(activity);
    });

    // Sort activities within each date
    Object.keys(grouped).forEach((date) => {
      grouped[date].sort((a, b) => a.startTime.getTime() - b.startTime.getTime());
    });

    setGroupedActivities(grouped);
  }, [activities]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const formatDuration = (startTime: Date, endTime: Date | null) => {
    const end = endTime || new Date();
    const durationMs = end.getTime() - startTime.getTime();
    const hours = Math.floor(durationMs / (1000 * 60 * 60));
    const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const formatSessionTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const getTodayStats = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todayActivities = activities.filter(a => {
      const activityDate = new Date(a.startTime);
      activityDate.setHours(0, 0, 0, 0);
      return activityDate.getTime() === today.getTime() && a.endTime;
    });

    let totalTime = 0;
    let totalTickets = 0;

    todayActivities.forEach(activity => {
      if (activity.endTime) {
        totalTime += activity.endTime.getTime() - activity.startTime.getTime();
      }
      totalTickets += activity.ticketCount || 0;
    });

    const hours = Math.floor(totalTime / (1000 * 60 * 60));
    const minutes = Math.floor((totalTime % (1000 * 60 * 60)) / (1000 * 60));

    return {
      time: `${hours}h ${minutes}m`,
      tickets: totalTickets,
      sessions: todayActivities.length,
    };
  };

  const getTotalStats = () => {
    let totalTime = 0;
    let totalSessions = 0;

    activities.forEach(activity => {
      if (activity.endTime) {
        totalTime += activity.endTime.getTime() - activity.startTime.getTime();
        totalSessions++;
      }
    });

    const hours = Math.floor(totalTime / (1000 * 60 * 60));
    const minutes = Math.floor((totalTime % (1000 * 60 * 60)) / (1000 * 60));

    return {
      totalTime: `${hours}h ${minutes}m`,
      totalSessions,
    };
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'call':
        return <Phone className="w-5 h-5 md:w-6 md:h-6 text-pink-500" />;
      case 'chat':
        return <MessageSquare className="w-5 h-5 md:w-6 md:h-6 text-purple-500" />;
      case 'email':
        return <Mail className="w-5 h-5 md:w-6 md:h-6 text-blue-500" />;
      case 'break':
        return <Coffee className="w-5 h-5 md:w-6 md:h-6 text-amber-600" />;
      default:
        return <Clock className="w-5 h-5 md:w-6 md:h-6 text-gray-500" />;
    }
  };

  const getActivityBadgeColor = (type: string) => {
    switch (type) {
      case 'call':
        return 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-0';
      case 'chat':
        return 'bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border-0';
      case 'email':
        return 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-0';
      case 'break':
        return 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-0';
      default:
        return 'bg-gray-50 dark:bg-gray-900/30 text-gray-700 dark:text-gray-300 border-0';
    }
  };

  const getRelativeDateLabel = (dateStr: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    const activityDate = new Date(dateStr);
    activityDate.setHours(0, 0, 0, 0);
    
    if (activityDate.getTime() === today.getTime()) {
      return 'Today';
    } else if (activityDate.getTime() === yesterday.getTime()) {
      return 'Yesterday';
    }
    return dateStr;
  };

  const handleStartStop = () => {
    if (isSessionActive) {
      onEndSession?.();
      toast.success('Session stopped');
    } else {
      onStartSession?.();
      toast.success('Session started');
    }
  };

  const handleAddActivity = () => {
    if (!newActivityTitle.trim()) {
      toast.error('Please enter an activity title');
      return;
    }

    const durationMinutes = parseInt(newActivityDuration) || 30;
    const now = new Date();
    const startTime = new Date(now.getTime() - durationMinutes * 60 * 1000);

    const newActivity: Activity = {
      id: `manual-${Date.now()}`,
      type: newActivityType,
      title: newActivityTitle,
      description: newActivityDescription || `Manually logged ${newActivityType} activity`,
      startTime,
      endTime: now,
      ticketCount: parseInt(newActivityTickets) || 0,
    };

    onAddActivity?.(newActivity);

    // Reset form
    setNewActivityTitle('');
    setNewActivityDescription('');
    setNewActivityDuration('30');
    setNewActivityTickets('0');
    setShowAddDialog(false);
    toast.success('Activity logged successfully');
  };

  const handleExportReport = () => {
    toast.info('Exporting report...');
    // Could implement CSV export here
  };

  const todayStats = getTodayStats();
  const totalStats = getTotalStats();

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-950 dark:to-gray-900">
      <div className="flex-shrink-0 p-4 md:p-8 pb-0">
        <Header title="Time Tracking & Work Backlog" onLogout={onLogout} onNavigate={onNavigate} agentProfile={agentProfile} />
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 md:p-8 pt-4 md:pt-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mb-6 md:mb-8">
            Track your work sessions and productivity
          </p>

          {/* Current Session Card */}
          <Card className="p-6 md:p-8 mb-6 md:mb-8 bg-gradient-to-br from-purple-500 to-indigo-600 border-0 shadow-lg text-white">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-white text-base md:text-lg mb-2">Current Session</h3>
                <div className="text-4xl md:text-5xl font-bold tracking-wider">
                  {formatSessionTime(sessionDuration)}
                </div>
              </div>
              <div className="flex flex-col items-start md:items-end gap-2">
                <span className="text-xs md:text-sm text-purple-100">Status</span>
                <Badge className={`${isSessionActive ? 'bg-emerald-500' : 'bg-gray-500'} text-white border-0 px-4 py-1`}>
                  {isSessionActive ? 'Active' : 'Idle'}
                </Badge>
              </div>
            </div>
            <Button
              onClick={handleStartStop}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white border-0"
            >
              {isSessionActive ? (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  Stop Tracking
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Start Tracking
                </>
              )}
            </Button>
          </Card>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8">
            <Card className="p-4 md:p-5 bg-white dark:bg-gray-900 border-0 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 md:w-5 md:h-5 text-blue-500" />
                <div className="text-xs md:text-sm text-gray-600 dark:text-gray-400">Today's Time</div>
              </div>
              <div className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">
                {todayStats.time}
              </div>
            </Card>

            <Card className="p-4 md:p-5 bg-white dark:bg-gray-900 border-0 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 md:w-5 md:h-5 text-purple-500" />
                <div className="text-xs md:text-sm text-gray-600 dark:text-gray-400">Today's Tickets</div>
              </div>
              <div className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">
                {todayStats.tickets}
              </div>
            </Card>

            <Card className="p-4 md:p-5 bg-white dark:bg-gray-900 border-0 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 md:w-5 md:h-5 text-emerald-500" />
                <div className="text-xs md:text-sm text-gray-600 dark:text-gray-400">Total Time</div>
              </div>
              <div className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">
                {totalStats.totalTime}
              </div>
            </Card>

            <Card className="p-4 md:p-5 bg-white dark:bg-gray-900 border-0 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4 md:w-5 md:h-5 text-orange-500" />
                <div className="text-xs md:text-sm text-gray-600 dark:text-gray-400">Total Sessions</div>
              </div>
              <div className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">
                {totalStats.totalSessions}
              </div>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-6 md:mb-8">
            <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Manual Session
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-[95vw] md:max-w-md">
                <DialogHeader>
                  <DialogTitle>Add Manual Session</DialogTitle>
                  <DialogDescription>
                    Manually log a work session to your timeline
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="activity-type">Activity Type</Label>
                    <Select value={newActivityType} onValueChange={(value) => setNewActivityType(value as Activity['type'])}>
                      <SelectTrigger id="activity-type">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="call">Calls</SelectItem>
                        <SelectItem value="chat">Chat</SelectItem>
                        <SelectItem value="email">Email</SelectItem>
                        <SelectItem value="break">Break</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="activity-title">Title</Label>
                    <Input
                      id="activity-title"
                      placeholder="e.g., Handled customer support calls"
                      value={newActivityTitle}
                      onChange={(e) => setNewActivityTitle(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="activity-description">Description</Label>
                    <Textarea
                      id="activity-description"
                      placeholder="Describe what you did..."
                      value={newActivityDescription}
                      onChange={(e) => setNewActivityDescription(e.target.value)}
                      rows={3}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="activity-duration">Duration (minutes)</Label>
                      <Input
                        id="activity-duration"
                        type="number"
                        placeholder="30"
                        value={newActivityDuration}
                        onChange={(e) => setNewActivityDuration(e.target.value)}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="activity-tickets">Tickets</Label>
                      <Input
                        id="activity-tickets"
                        type="number"
                        placeholder="0"
                        value={newActivityTickets}
                        onChange={(e) => setNewActivityTickets(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddActivity} className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700">
                    Add Session
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Button variant="outline" onClick={handleExportReport} className="border-gray-300 dark:border-gray-700">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>

          {/* Activity Timeline */}
          <div className="space-y-6 md:space-y-8">
            {Object.keys(groupedActivities).length === 0 ? (
              <Card className="p-8 md:p-12 text-center bg-white dark:bg-gray-900 border-0 shadow-sm">
                <Clock className="w-12 h-12 md:w-16 md:h-16 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
                <h3 className="text-gray-800 dark:text-gray-200 mb-2">No activities yet</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Start tracking or add a manual session to see your timeline
                </p>
              </Card>
            ) : (
              Object.keys(groupedActivities).map((dateStr) => {
                const dayActivities = groupedActivities[dateStr];
                return (
                  <div key={dateStr}>
                    {/* Date Header */}
                    <div className="flex items-center gap-3 mb-4">
                      <Calendar className="w-5 h-5 md:w-6 md:h-6 text-gray-600 dark:text-gray-400" />
                      <h3 className="text-gray-800 dark:text-gray-200 text-base md:text-lg">
                        {getRelativeDateLabel(dateStr)}
                      </h3>
                      <Badge variant="secondary" className="bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border-0 text-xs md:text-sm">
                        {dayActivities.reduce((total, a) => {
                          if (a.endTime) {
                            const duration = a.endTime.getTime() - a.startTime.getTime();
                            return total + duration;
                          }
                          return total;
                        }, 0) / (1000 * 60 * 60) > 0 
                          ? `${Math.floor(dayActivities.reduce((total, a) => {
                              if (a.endTime) {
                                const duration = a.endTime.getTime() - a.startTime.getTime();
                                return total + duration;
                              }
                              return total;
                            }, 0) / (1000 * 60 * 60))}h ${Math.floor((dayActivities.reduce((total, a) => {
                              if (a.endTime) {
                                const duration = a.endTime.getTime() - a.startTime.getTime();
                                return total + duration;
                              }
                              return total;
                            }, 0) % (1000 * 60 * 60)) / (1000 * 60))}m`
                          : `${Math.floor(dayActivities.reduce((total, a) => {
                              if (a.endTime) {
                                const duration = a.endTime.getTime() - a.startTime.getTime();
                                return total + duration;
                              }
                              return total;
                            }, 0) / (1000 * 60))}m`}
                      </Badge>
                    </div>

                    {/* Activities */}
                    <div className="space-y-3">
                      {dayActivities.map((activity) => (
                        <Card
                          key={activity.id}
                          className="p-4 md:p-5 bg-white dark:bg-gray-900 border-0 shadow-sm hover:shadow-md transition-all"
                        >
                          <div className="flex items-start gap-3 md:gap-4">
                            {/* Icon */}
                            <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-xl flex items-center justify-center">
                              {getActivityIcon(activity.type)}
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <Badge variant="secondary" className={getActivityBadgeColor(activity.type)}>
                                    {activity.type}
                                  </Badge>
                                  <span className="text-xs md:text-sm text-gray-600 dark:text-gray-400">
                                    {formatTime(activity.startTime)} - {activity.endTime ? formatTime(activity.endTime) : 'Ongoing'}
                                  </span>
                                </div>
                                <div className="flex items-center gap-3">
                                  <span className="text-lg md:text-xl font-semibold text-gray-800 dark:text-gray-200">
                                    {formatDuration(activity.startTime, activity.endTime)}
                                  </span>
                                </div>
                              </div>
                              <h4 className="text-gray-800 dark:text-gray-200 mb-1 text-sm md:text-base">
                                {activity.title}
                              </h4>
                              {activity.ticketCount !== undefined && activity.ticketCount > 0 && (
                                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">
                                  {activity.ticketCount} tickets
                                </p>
                              )}
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
