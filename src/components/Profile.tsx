import { Header } from './Header';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { AgentProfile } from '../App';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Briefcase, 
  Calendar,
  Shield,
  Eye,
  Lock,
  Award,
  Clock,
  TrendingUp,
  Star
} from 'lucide-react';

interface ProfileProps {
  onLogout: () => void;
  onNavigate: (page: string) => void;
  agentProfile: AgentProfile;
  onProfileUpdate: (profile: AgentProfile) => void;
}

export function Profile({ onLogout, onNavigate, agentProfile }: ProfileProps) {

  const stats = [
    { label: 'Total Calls', value: '1,248', icon: Phone, color: 'from-blue-500 to-indigo-600' },
    { label: 'Avg. Rating', value: '4.8', icon: Star, color: 'from-yellow-500 to-orange-500' },
    { label: 'Response Time', value: '2m 15s', icon: Clock, color: 'from-emerald-500 to-green-600' },
    { label: 'Resolution Rate', value: '94%', icon: TrendingUp, color: 'from-purple-500 to-pink-600' },
  ];

  const achievements = [
    { title: 'Top Performer', description: 'Highest customer satisfaction this month', icon: Award, color: 'bg-yellow-500' },
    { title: 'Fast Responder', description: 'Consistently quick response times', icon: Clock, color: 'bg-blue-500' },
    { title: 'Problem Solver', description: 'Resolved 500+ complex issues', icon: Shield, color: 'bg-purple-500' },
  ];

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-900 dark:to-black">
      <div className="flex-shrink-0 p-4 sm:p-8 pb-0">
        <Header title="My Profile" onLogout={onLogout} onNavigate={onNavigate} agentProfile={agentProfile} />
      </div>

      <div className="flex-1 overflow-y-auto p-4 sm:p-8 pt-4 sm:pt-6">
        <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6">
          {/* Profile Header Card */}
          <Card className="p-4 sm:p-8 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
              <div className="relative">
                <Avatar className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-purple-500 to-indigo-600 shadow-lg">
                  {agentProfile.profilePicture ? (
                    <AvatarImage src={agentProfile.profilePicture} alt={`${agentProfile.firstName} ${agentProfile.lastName}`} />
                  ) : (
                    <AvatarFallback className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white text-2xl sm:text-3xl">
                      {agentProfile.firstName.charAt(0)}{agentProfile.lastName.charAt(0)}
                    </AvatarFallback>
                  )}
                </Avatar>
              </div>
              
              <div className="flex-1 w-full text-center sm:text-left">
                <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between mb-2">
                  <div>
                    <h2 className="text-gray-800 dark:text-gray-100 mb-1">
                      {agentProfile.firstName} {agentProfile.lastName}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400">{agentProfile.jobTitle}</p>
                  </div>
                  <Badge className="bg-gradient-to-r from-emerald-500 to-green-600 text-white border-0 mt-2 sm:mt-0">
                    Active
                  </Badge>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-4">
                  <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-600 dark:text-gray-400">
                    <Mail className="w-4 h-4 flex-shrink-0" />
                    <span className="text-sm truncate">{agentProfile.email}</span>
                  </div>
                  <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-600 dark:text-gray-400">
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    <span className="text-sm">{agentProfile.phone}</span>
                  </div>
                  <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-600 dark:text-gray-400">
                    <MapPin className="w-4 h-4 flex-shrink-0" />
                    <span className="text-sm">{agentProfile.location}</span>
                  </div>
                  <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-600 dark:text-gray-400">
                    <Calendar className="w-4 h-4 flex-shrink-0" />
                    <span className="text-sm">Joined {agentProfile.joinDate}</span>
                  </div>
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

          {/* Tabs Section */}
          <Tabs defaultValue="personal" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none h-auto">
              <TabsTrigger value="personal" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white text-xs sm:text-sm py-2 sm:py-2.5">
                <span className="hidden sm:inline">Personal Information</span>
                <span className="sm:hidden">Personal Info</span>
              </TabsTrigger>
              <TabsTrigger value="achievements" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white text-xs sm:text-sm py-2 sm:py-2.5">
                Achievements
              </TabsTrigger>
              <TabsTrigger value="security" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white text-xs sm:text-sm py-2 sm:py-2.5">
                Security
              </TabsTrigger>
            </TabsList>

            {/* Personal Information Tab */}
            <TabsContent value="personal" className="mt-4 sm:mt-6">
              <Card className="p-4 sm:p-8 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
                <h3 className="text-gray-800 dark:text-gray-100 mb-4 sm:mb-6">Personal Information</h3>

                <div className="space-y-4 sm:space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <Label className="flex items-center gap-2 mb-2 text-gray-700 dark:text-gray-300">
                        <User className="w-4 h-4 text-purple-500" />
                        First Name
                      </Label>
                      <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-lg border-0">
                        <p className="text-gray-800 dark:text-gray-100">{agentProfile.firstName}</p>
                      </div>
                    </div>
                    <div>
                      <Label className="flex items-center gap-2 mb-2 text-gray-700 dark:text-gray-300">
                        <User className="w-4 h-4 text-purple-500" />
                        Last Name
                      </Label>
                      <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-lg border-0">
                        <p className="text-gray-800 dark:text-gray-100">{agentProfile.lastName}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label className="flex items-center gap-2 mb-2 text-gray-700 dark:text-gray-300">
                      <Mail className="w-4 h-4 text-purple-500" />
                      Email Address
                    </Label>
                    <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-lg border-0">
                      <p className="text-gray-800 dark:text-gray-100">{agentProfile.email}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <Label className="flex items-center gap-2 mb-2 text-gray-700 dark:text-gray-300">
                        <Phone className="w-4 h-4 text-purple-500" />
                        Phone Number
                      </Label>
                      <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-lg border-0">
                        <p className="text-gray-800 dark:text-gray-100">{agentProfile.phone}</p>
                      </div>
                    </div>
                    <div>
                      <Label className="flex items-center gap-2 mb-2 text-gray-700 dark:text-gray-300">
                        <MapPin className="w-4 h-4 text-purple-500" />
                        Location
                      </Label>
                      <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-lg border-0">
                        <p className="text-gray-800 dark:text-gray-100">{agentProfile.location}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label className="flex items-center gap-2 mb-2 text-gray-700 dark:text-gray-300">
                      <Briefcase className="w-4 h-4 text-purple-500" />
                      Job Title
                    </Label>
                    <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-lg border-0">
                      <p className="text-gray-800 dark:text-gray-100">{agentProfile.jobTitle}</p>
                    </div>
                  </div>

                  <div>
                    <Label className="flex items-center gap-2 mb-2 text-gray-700 dark:text-gray-300">
                      <User className="w-4 h-4 text-purple-500" />
                      Bio
                    </Label>
                    <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-lg border-0 min-h-[100px]">
                      <p className="text-gray-800 dark:text-gray-100">{agentProfile.bio}</p>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>

            {/* Achievements Tab */}
            <TabsContent value="achievements" className="mt-4 sm:mt-6">
              <Card className="p-4 sm:p-8 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
                <h3 className="text-gray-800 dark:text-gray-100 mb-4 sm:mb-6">Your Achievements</h3>
                <div className="space-y-3 sm:space-y-4">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="p-4 sm:p-6 bg-gray-50 dark:bg-gray-700 rounded-2xl">
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 ${achievement.color} rounded-xl flex items-center justify-center shadow-sm flex-shrink-0`}>
                          <achievement.icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-gray-800 dark:text-gray-100 mb-1">{achievement.title}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{achievement.description}</p>
                        </div>
                        <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0">
                          <Star className="w-3 h-3 mr-1" />
                          Earned
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security" className="mt-4 sm:mt-6">
              <Card className="p-4 sm:p-8 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
                <h3 className="text-gray-800 dark:text-gray-100 mb-4 sm:mb-6">Security Settings</h3>
                
                <div className="space-y-6">
                  {/* Password Section */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Lock className="w-5 h-5 text-purple-500" />
                      <h4 className="text-gray-800 dark:text-gray-100">Password</h4>
                    </div>
                    <div className="p-6 bg-gray-50 dark:bg-gray-700 rounded-xl">
                      <p className="text-gray-800 dark:text-gray-100 mb-1">Last changed: January 15, 2024</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Contact your administrator to change your password</p>
                    </div>
                  </div>

                  <Separator className="dark:bg-gray-700" />

                  {/* Privacy Settings */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Eye className="w-5 h-5 text-purple-500" />
                      <h4 className="text-gray-800 dark:text-gray-100">Privacy Settings</h4>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                        <div>
                          <p className="text-gray-800 dark:text-gray-100">Show online status</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Others can see when you're online</p>
                        </div>
                        <Badge className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-0">Enabled</Badge>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                        <div>
                          <p className="text-gray-800 dark:text-gray-100">Profile visibility</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Your profile is visible to team members</p>
                        </div>
                        <Badge className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-0">Enabled</Badge>
                      </div>
                    </div>
                  </div>

                  <Separator className="dark:bg-gray-700" />

                  {/* Two-Factor Authentication */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Shield className="w-5 h-5 text-purple-500" />
                      <h4 className="text-gray-800 dark:text-gray-100">Two-Factor Authentication</h4>
                    </div>
                    <div className="p-6 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-2xl border border-purple-200 dark:border-purple-800">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-800 dark:text-gray-100 mb-1">Enhanced Security Active</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Two-factor authentication is enabled on your account
                          </p>
                        </div>
                        <Badge className="bg-emerald-500 text-white border-0">
                          <Shield className="w-3 h-3 mr-1" />
                          Active
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
