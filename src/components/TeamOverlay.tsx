import { useState } from 'react';
import { Users, Phone, MessageSquare, Video, MoreVertical, UserPlus, Trash2, UserCircle } from 'lucide-react';
import { Header } from './Header';
import { Card } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { AgentProfile } from '../App';
import { toast } from 'sonner';

interface TeamOverlayProps {
  onLogout: () => void;
  onNavigate: (page: string, contactName?: string) => void;
  agentProfile: AgentProfile;
  onViewUserInfo?: (userData: any) => void;
}

interface TeamMember {
  id: number;
  firstName: string;
  lastName: string;
  status: 'Available' | 'Busy' | 'Break' | 'Crak' | 'Offline';
  role: string;
  extension: string;
  currentActivity?: string;
  avatar: string;
}

export function TeamOverlay({ onLogout, onNavigate, agentProfile, onViewUserInfo }: TeamOverlayProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newMember, setNewMember] = useState({
    firstName: '',
    lastName: '',
    role: '',
    extension: '',
    status: 'Available' as 'Available' | 'Busy' | 'Break' | 'Crak' | 'Offline',
  });

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: 1,
      firstName: 'Agent',
      lastName: 'Smith',
      status: 'Break',
      role: 'Customer Support Specialist',
      extension: '001',
      currentActivity: 'On scheduled break',
      avatar: 'AS',
    },
    {
      id: 2,
      firstName: 'Sarah',
      lastName: 'Johnson',
      status: 'Available',
      role: 'Senior Support Agent',
      extension: '002',
      currentActivity: 'Ready for calls',
      avatar: 'SJ',
    },
    {
      id: 3,
      firstName: 'Michael',
      lastName: 'Chen',
      status: 'Busy',
      role: 'Technical Support',
      extension: '003',
      currentActivity: 'On active call - 15:32',
      avatar: 'MC',
    },
    {
      id: 4,
      firstName: 'Emily',
      lastName: 'Rodriguez',
      status: 'Available',
      role: 'Customer Success Manager',
      extension: '004',
      currentActivity: 'Available',
      avatar: 'ER',
    },
    {
      id: 5,
      firstName: 'David',
      lastName: 'Kim',
      status: 'Crak',
      role: 'Support Agent',
      extension: '005',
      currentActivity: 'In training session',
      avatar: 'DK',
    },
    {
      id: 6,
      firstName: 'Jessica',
      lastName: 'Brown',
      status: 'Busy',
      role: 'Senior Agent',
      extension: '006',
      currentActivity: 'Handling escalation',
      avatar: 'JB',
    },
    {
      id: 7,
      firstName: 'Alex',
      lastName: 'Taylor',
      status: 'Available',
      role: 'Support Specialist',
      extension: '007',
      currentActivity: 'Ready',
      avatar: 'AT',
    },
    {
      id: 8,
      firstName: 'Rachel',
      lastName: 'Martinez',
      status: 'Offline',
      role: 'Part-time Agent',
      extension: '008',
      currentActivity: 'Off shift',
      avatar: 'RM',
    },
  ]);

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

  const handleCall = (member: TeamMember) => {
    toast.info(`Calling ${member.firstName} ${member.lastName} (Ext: ${member.extension})`);
  };

  const handleMessage = (member: TeamMember) => {
    const contactName = `${member.firstName} ${member.lastName}`;
    toast.success(`Opening chat with ${contactName}`);
    onNavigate('chat', contactName);
  };

  const handleVideo = (member: TeamMember) => {
    toast.info(`Starting video call with ${member.firstName} ${member.lastName}`);
  };

  const handleAddMember = () => {
    if (!newMember.firstName || !newMember.lastName || !newMember.role || !newMember.extension) {
      toast.error('Please fill in all required fields');
      return;
    }

    const avatar = `${newMember.firstName.charAt(0)}${newMember.lastName.charAt(0)}`.toUpperCase();
    const newTeamMember: TeamMember = {
      id: teamMembers.length + 1,
      firstName: newMember.firstName,
      lastName: newMember.lastName,
      status: newMember.status,
      role: newMember.role,
      extension: newMember.extension,
      currentActivity: newMember.status === 'Available' ? 'Ready' : 'Not available',
      avatar: avatar,
    };

    setTeamMembers([...teamMembers, newTeamMember]);
    setIsAddDialogOpen(false);
    setNewMember({
      firstName: '',
      lastName: '',
      role: '',
      extension: '',
      status: 'Available',
    });
    toast.success(`${newMember.firstName} ${newMember.lastName} added to the team!`);
  };

  const handleRemoveMember = (memberId: number, memberName: string) => {
    setTeamMembers(teamMembers.filter(member => member.id !== memberId));
    toast.success(`${memberName} removed from the team`);
  };

  const handleViewProfile = (member: TeamMember) => {
    const userData = {
      id: member.id,
      firstName: member.firstName,
      lastName: member.lastName,
      status: member.status,
      role: member.role,
      extension: member.extension,
      email: `${member.firstName.toLowerCase()}.${member.lastName.toLowerCase()}@company.com`,
      phone: `+1 (555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
      location: 'New York, USA',
      joinDate: 'Jan 2023',
      currentActivity: member.currentActivity,
      avatar: member.avatar,
      bio: `Experienced ${member.role.toLowerCase()} dedicated to providing excellent customer service and support.`,
      department: 'Customer Support',
    };
    onViewUserInfo?.(userData);
  };

  const statusCounts = {
    Available: teamMembers.filter(m => m.status === 'Available').length,
    Busy: teamMembers.filter(m => m.status === 'Busy').length,
    Break: teamMembers.filter(m => m.status === 'Break').length,
    Crak: teamMembers.filter(m => m.status === 'Crak').length,
    Offline: teamMembers.filter(m => m.status === 'Offline').length,
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-900 dark:to-black">
      <div className="flex-shrink-0 p-4 sm:p-6 lg:p-8 pb-0">
        <Header title="Team Overview" onLogout={onLogout} onNavigate={onNavigate} agentProfile={agentProfile} />
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 pt-4 sm:pt-6">
        {/* Team Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-4 sm:mb-6">
          <Card className="p-3 sm:p-4 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-xl sm:text-2xl text-gray-800 dark:text-gray-100">{statusCounts.Available}</div>
                <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Available</div>
              </div>
            </div>
          </Card>

          <Card className="p-3 sm:p-4 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-orange-500 rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-xl sm:text-2xl text-gray-800 dark:text-gray-100">{statusCounts.Busy}</div>
                <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Busy</div>
              </div>
            </div>
          </Card>

          <Card className="p-3 sm:p-4 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-pink-500 rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-xl sm:text-2xl text-gray-800 dark:text-gray-100">{statusCounts.Break}</div>
                <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Break</div>
              </div>
            </div>
          </Card>

          <Card className="p-3 sm:p-4 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-slate-500 rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-xl sm:text-2xl text-gray-800 dark:text-gray-100">{statusCounts.Crak}</div>
                <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Crak</div>
              </div>
            </div>
          </Card>

          <Card className="p-3 sm:p-4 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-400 rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-xl sm:text-2xl text-gray-800 dark:text-gray-100">{statusCounts.Offline}</div>
                <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Offline</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Team Members Grid */}
        <div>
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <h2 className="text-gray-800 dark:text-gray-100">Team Members</h2>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white shadow-sm text-sm">
                  <UserPlus className="w-4 h-4 sm:mr-2" />
                  <span className="hidden sm:inline">Add Team Member</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-[95vw] sm:max-w-[425px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Add New Team Member</DialogTitle>
                  <DialogDescription>
                    Add a new member to your team. Fill in their details below.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        value={newMember.firstName}
                        onChange={(e) => setNewMember({ ...newMember, firstName: e.target.value })}
                        placeholder="John"
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        value={newMember.lastName}
                        onChange={(e) => setNewMember({ ...newMember, lastName: e.target.value })}
                        placeholder="Doe"
                        className="mt-2"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="role">Role *</Label>
                    <Input
                      id="role"
                      value={newMember.role}
                      onChange={(e) => setNewMember({ ...newMember, role: e.target.value })}
                      placeholder="Customer Support Specialist"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="extension">Extension *</Label>
                    <Input
                      id="extension"
                      value={newMember.extension}
                      onChange={(e) => setNewMember({ ...newMember, extension: e.target.value })}
                      placeholder="009"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="status">Initial Status</Label>
                    <Select 
                      value={newMember.status} 
                      onValueChange={(value: any) => setNewMember({ ...newMember, status: value })}
                    >
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Available">Available</SelectItem>
                        <SelectItem value="Busy">Busy</SelectItem>
                        <SelectItem value="Break">Break</SelectItem>
                        <SelectItem value="Crak">Crak</SelectItem>
                        <SelectItem value="Offline">Offline</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button
                      variant="outline"
                      onClick={() => setIsAddDialogOpen(false)}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleAddMember}
                      className="flex-1 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white"
                    >
                      Add Member
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {teamMembers.map((member) => (
              <Card 
                key={member.id} 
                className="p-4 sm:p-6 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none hover:shadow-md dark:hover:shadow-lg dark:hover:shadow-purple-900/20 transition-shadow"
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <Avatar className={`w-12 h-12 sm:w-16 sm:h-16 ${getStatusColor(member.status)} shadow-md flex-shrink-0`}>
                    <AvatarFallback className={`${getStatusColor(member.status)} text-base sm:text-xl`}>
                      {member.avatar}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-gray-800 dark:text-gray-100 truncate text-sm sm:text-base">
                          {member.firstName} {member.lastName}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 truncate">{member.role}</p>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="flex-shrink-0 ml-2"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem 
                            onClick={() => handleViewProfile(member)}
                          >
                            <UserCircle className="w-4 h-4 mr-2" />
                            View Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => handleRemoveMember(member.id, `${member.firstName} ${member.lastName}`)}
                            className="text-red-600 focus:text-red-600 focus:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Remove from Team
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mb-2 sm:mb-3">
                      <Badge className={`${getStatusBadgeColor(member.status)} text-xs`}>
                        {member.status}
                      </Badge>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        Ext: {member.extension}
                      </span>
                    </div>

                    {member.currentActivity && (
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-2 sm:mb-3 truncate">
                        {member.currentActivity}
                      </p>
                    )}

                    <div className="flex gap-1.5 sm:gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleCall(member)}
                        disabled={member.status === 'Offline'}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white shadow-sm disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm min-h-[36px]"
                      >
                        <Phone className="w-3 h-3 sm:mr-1" />
                        <span className="hidden sm:inline">Call</span>
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleMessage(member)}
                        disabled={member.status === 'Offline'}
                        variant="outline"
                        className="flex-1 border-gray-200 dark:border-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm min-h-[36px]"
                      >
                        <MessageSquare className="w-3 h-3 sm:mr-1" />
                        <span className="hidden sm:inline">Chat</span>
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleVideo(member)}
                        disabled={member.status === 'Offline'}
                        variant="outline"
                        className="border-gray-200 dark:border-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm min-h-[36px] px-2 sm:px-3"
                      >
                        <Video className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
