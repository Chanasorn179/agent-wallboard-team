import { useState, useEffect } from 'react';
import { Header } from './Header';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { ScrollArea } from './ui/scroll-area';
import { Clock, Plus, Play, CheckCircle, AlertCircle, Search, Filter } from 'lucide-react';
import { AgentProfile } from '../App';
import { toast } from 'sonner';

interface WorkItem {
  id: number;
  customerName: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  receivedAt: number; // timestamp
  startedAt?: number;
  completedAt?: number;
  category: string;
}

interface WorkQueueProps {
  onLogout: () => void;
  onNavigate: (page: string) => void;
  agentProfile: AgentProfile;
  onQueueUpdate: (queueCount: number, timeBacklog: number) => void;
}

export function WorkQueue({ onLogout, onNavigate, agentProfile, onQueueUpdate }: WorkQueueProps) {
  const [workItems, setWorkItems] = useState<WorkItem[]>([]);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');

  // New work item form
  const [newItem, setNewItem] = useState({
    customerName: '',
    title: '',
    description: '',
    priority: 'medium' as 'low' | 'medium' | 'high' | 'urgent',
    category: 'General Support',
  });

  // Load work items from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('agent-wallboard-workitems');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setWorkItems(parsed);
        } catch (e) {
          // Initialize with default items if parsing fails
          initializeDefaultItems();
        }
      } else {
        // Initialize with default items
        initializeDefaultItems();
      }
    }
  }, []);

  const initializeDefaultItems = () => {
    const now = Date.now();
    const defaultItems: WorkItem[] = [
      {
        id: 1,
        customerName: 'Sarah Johnson',
        title: 'Account Access Issue',
        description: 'Customer unable to access their account after password reset',
        status: 'pending',
        priority: 'high',
        receivedAt: now - 3600000, // 1 hour ago
        category: 'Account Support',
      },
      {
        id: 2,
        customerName: 'Mike Chen',
        title: 'Billing Question',
        description: 'Customer has questions about recent charges on their account',
        status: 'pending',
        priority: 'medium',
        receivedAt: now - 1800000, // 30 minutes ago
        category: 'Billing',
      },
      {
        id: 3,
        customerName: 'Emily Rodriguez',
        title: 'Feature Request',
        description: 'Customer requesting additional features for their subscription',
        status: 'pending',
        priority: 'low',
        receivedAt: now - 900000, // 15 minutes ago
        category: 'General Support',
      },
    ];
    setWorkItems(defaultItems);
  };

  // Save to localStorage whenever items change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('agent-wallboard-workitems', JSON.stringify(workItems));
    }
  }, [workItems]);

  // Calculate and update queue metrics
  useEffect(() => {
    const pendingItems = workItems.filter(item => item.status !== 'completed');
    const queueCount = pendingItems.length;
    
    // Calculate total time backlog in seconds
    const now = Date.now();
    const totalBacklogMs = pendingItems.reduce((sum, item) => {
      return sum + (now - item.receivedAt);
    }, 0);
    const timeBacklogSeconds = Math.floor(totalBacklogMs / 1000);
    
    onQueueUpdate(queueCount, timeBacklogSeconds);
  }, [workItems, onQueueUpdate]);

  const formatElapsedTime = (timestamp: number) => {
    const now = Date.now();
    const elapsed = Math.floor((now - timestamp) / 1000); // in seconds
    
    const hours = Math.floor(elapsed / 3600);
    const minutes = Math.floor((elapsed % 3600) / 60);
    const seconds = elapsed % 60;
    
    if (hours > 0) {
      return `${hours}h ${minutes}m ${seconds}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${seconds}s`;
    } else {
      return `${seconds}s`;
    }
  };

  const handleAddItem = () => {
    if (!newItem.customerName || !newItem.title) {
      toast.error('Please fill in customer name and title');
      return;
    }

    const workItem: WorkItem = {
      id: Date.now(),
      customerName: newItem.customerName,
      title: newItem.title,
      description: newItem.description,
      status: 'pending',
      priority: newItem.priority,
      receivedAt: Date.now(),
      category: newItem.category,
    };

    setWorkItems(prev => [workItem, ...prev]);
    setNewItem({
      customerName: '',
      title: '',
      description: '',
      priority: 'medium',
      category: 'General Support',
    });
    setShowAddDialog(false);
    toast.success('Work item added to queue');
  };

  const handleStartWork = (id: number) => {
    setWorkItems(prev => prev.map(item => 
      item.id === id 
        ? { ...item, status: 'in-progress' as const, startedAt: Date.now() }
        : item
    ));
    toast.success('Work started');
  };

  const handleCompleteWork = (id: number) => {
    setWorkItems(prev => prev.map(item => 
      item.id === id 
        ? { ...item, status: 'completed' as const, completedAt: Date.now() }
        : item
    ));
    toast.success('Work completed');
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      case 'high':
        return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
      case 'medium':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'low':
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'in-progress':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'completed':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  // Filter items
  const filteredItems = workItems.filter(item => {
    const matchesSearch = 
      item.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || item.priority === filterPriority;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-950 dark:to-gray-900">
      <div className="flex-shrink-0 p-4 sm:p-6 lg:p-8 pb-0">
        <Header title="Work Queue" onLogout={onLogout} onNavigate={onNavigate} agentProfile={agentProfile} />
      </div>

      <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 pt-4 sm:pt-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
          <Card className="p-3 sm:p-4 bg-white dark:bg-gray-900 border-0 shadow-sm dark:shadow-gray-800/50">
            <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">Total Queue</div>
            <div className="text-xl sm:text-2xl text-gray-800 dark:text-gray-100">
              {workItems.filter(i => i.status !== 'completed').length}
            </div>
          </Card>

          <Card className="p-3 sm:p-4 bg-white dark:bg-gray-900 border-0 shadow-sm dark:shadow-gray-800/50">
            <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">Pending</div>
            <div className="text-xl sm:text-2xl text-yellow-600 dark:text-yellow-400">
              {workItems.filter(i => i.status === 'pending').length}
            </div>
          </Card>

          <Card className="p-3 sm:p-4 bg-white dark:bg-gray-900 border-0 shadow-sm dark:shadow-gray-800/50">
            <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">In Progress</div>
            <div className="text-xl sm:text-2xl text-blue-600 dark:text-blue-400">
              {workItems.filter(i => i.status === 'in-progress').length}
            </div>
          </Card>

          <Card className="p-3 sm:p-4 bg-white dark:bg-gray-900 border-0 shadow-sm dark:shadow-gray-800/50">
            <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">Completed Today</div>
            <div className="text-xl sm:text-2xl text-green-600 dark:text-green-400">
              {workItems.filter(i => i.status === 'completed').length}
            </div>
          </Card>
        </div>

        {/* Filters and Add Button */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search by customer or title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800"
            />
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="flex-1 sm:w-32 md:w-40 bg-white dark:bg-gray-900">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterPriority} onValueChange={setFilterPriority}>
              <SelectTrigger className="flex-1 sm:w-32 md:w-40 bg-white dark:bg-gray-900">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priority</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white shadow-sm w-full sm:w-auto">
                <Plus className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Add Work Item</span>
                <span className="sm:hidden">Add Item</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-white dark:bg-gray-900 max-h-[90vh] overflow-y-auto max-w-[95vw] sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Work Item</DialogTitle>
                <DialogDescription>
                  Add a new customer work item to the queue
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-4">
                <div>
                  <Label>Customer Name</Label>
                  <Input
                    value={newItem.customerName}
                    onChange={(e) => setNewItem({ ...newItem, customerName: e.target.value })}
                    placeholder="Enter customer name"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label>Title</Label>
                  <Input
                    value={newItem.title}
                    onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                    placeholder="Brief description of the issue"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={newItem.description}
                    onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                    placeholder="Detailed description"
                    className="mt-1"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Priority</Label>
                    <Select 
                      value={newItem.priority} 
                      onValueChange={(value: any) => setNewItem({ ...newItem, priority: value })}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Category</Label>
                    <Select 
                      value={newItem.category} 
                      onValueChange={(value) => setNewItem({ ...newItem, category: value })}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="General Support">General Support</SelectItem>
                        <SelectItem value="Account Support">Account Support</SelectItem>
                        <SelectItem value="Billing">Billing</SelectItem>
                        <SelectItem value="Technical">Technical</SelectItem>
                        <SelectItem value="Sales">Sales</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowAddDialog(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleAddItem}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white"
                >
                  Add Item
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Work Items List */}
        <div className="space-y-2 sm:space-y-3">
          {filteredItems.length === 0 ? (
            <Card className="p-8 sm:p-12 bg-white dark:bg-gray-900 border-0 shadow-sm dark:shadow-gray-800/50 text-center">
              <AlertCircle className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400 dark:text-gray-600 mx-auto mb-3 sm:mb-4" />
              <p className="text-gray-600 dark:text-gray-400">No work items found</p>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                Try adjusting your filters or add a new work item
              </p>
            </Card>
          ) : (
            filteredItems.map((item) => (
              <WorkItemCard
                key={item.id}
                item={item}
                onStart={handleStartWork}
                onComplete={handleCompleteWork}
                formatElapsedTime={formatElapsedTime}
                getPriorityColor={getPriorityColor}
                getStatusColor={getStatusColor}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

interface WorkItemCardProps {
  item: WorkItem;
  onStart: (id: number) => void;
  onComplete: (id: number) => void;
  formatElapsedTime: (timestamp: number) => string;
  getPriorityColor: (priority: string) => string;
  getStatusColor: (status: string) => string;
}

function WorkItemCard({ 
  item, 
  onStart, 
  onComplete, 
  formatElapsedTime, 
  getPriorityColor, 
  getStatusColor 
}: WorkItemCardProps) {
  const [elapsedTime, setElapsedTime] = useState(formatElapsedTime(item.receivedAt));

  // Update elapsed time every second
  useEffect(() => {
    if (item.status !== 'completed') {
      const timer = setInterval(() => {
        setElapsedTime(formatElapsedTime(item.receivedAt));
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [item.receivedAt, item.status, formatElapsedTime]);

  return (
    <Card className="p-4 sm:p-5 bg-white dark:bg-gray-900 border-0 shadow-sm dark:shadow-gray-800/50 hover:shadow-md dark:hover:shadow-gray-700/50 transition-shadow">
      <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
        <div className="flex-1 min-w-0 w-full">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <h3 className="text-gray-800 dark:text-gray-100">{item.customerName}</h3>
            <Badge className={`${getPriorityColor(item.priority)} text-xs`}>
              {item.priority}
            </Badge>
            <Badge className={`${getStatusColor(item.status)} text-xs`}>
              {item.status === 'in-progress' ? 'In Progress' : item.status}
            </Badge>
            <span className="text-xs text-gray-500 dark:text-gray-400">{item.category}</span>
          </div>

          <p className="text-gray-800 dark:text-gray-200 mb-2">{item.title}</p>
          
          {item.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{item.description}</p>
          )}

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-sm">
            <div className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
              <Clock className="w-4 h-4" />
              <span>Waiting: {elapsedTime}</span>
            </div>
            {item.status === 'completed' && item.completedAt && (
              <div className="flex items-center gap-1.5 text-green-600 dark:text-green-400">
                <CheckCircle className="w-4 h-4" />
                <span>Completed</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          {item.status === 'pending' && (
            <Button
              onClick={() => onStart(item.id)}
              className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white shadow-sm flex-1 sm:flex-none min-h-[44px]"
            >
              <Play className="w-4 h-4 mr-2" />
              Start
            </Button>
          )}
          {item.status === 'in-progress' && (
            <Button
              onClick={() => onComplete(item.id)}
              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-sm flex-1 sm:flex-none min-h-[44px]"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Complete
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
