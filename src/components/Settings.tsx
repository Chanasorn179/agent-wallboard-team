import { useState, useRef } from 'react';
import { Bell, Lock, Monitor, Volume2, Mail, Smartphone, User, Camera, X } from 'lucide-react';
import { Header } from './Header';
import { Card } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Switch } from './ui/switch';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { AgentProfile } from '../App';
import { toast } from 'sonner';

interface SettingsProps {
  onLogout: () => void;
  onNavigate: (page: string) => void;
  agentProfile: AgentProfile;
  onProfileUpdate: (profile: AgentProfile) => void;
  darkMode: boolean;
  onDarkModeToggle: (enabled: boolean) => void;
}

export function Settings({ onLogout, onNavigate, agentProfile, onProfileUpdate, darkMode, onDarkModeToggle }: SettingsProps) {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  // Profile editing state
  const [editedProfile, setEditedProfile] = useState<AgentProfile>(agentProfile);
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpdatePassword = () => {
    toast.success('Password updated successfully!');
  };

  const handleProfilePictureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file type
      const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif'];
      if (!validTypes.includes(file.type)) {
        toast.error('Please upload a PNG, JPG, or GIF file');
        return;
      }

      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        return;
      }

      // Convert to base64
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setEditedProfile({ ...editedProfile, profilePicture: base64String });
        toast.success('Profile picture updated');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveProfilePicture = () => {
    setEditedProfile({ ...editedProfile, profilePicture: undefined });
    toast.info('Profile picture removed');
  };

  const handleSaveProfile = () => {
    onProfileUpdate(editedProfile);
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  const handleCancelEdit = () => {
    setEditedProfile(agentProfile);
    setIsEditing(false);
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-900 dark:to-black">
      <div className="flex-shrink-0 p-4 md:p-8 pb-0">
        <Header title="Settings" onLogout={onLogout} onNavigate={onNavigate} agentProfile={agentProfile} />
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 md:p-8 pt-4 md:pt-6">
        <Tabs defaultValue="profile" className="max-w-4xl">
          <TabsList className="mb-4 sm:mb-6 grid grid-cols-2 lg:grid-cols-4 w-full lg:w-auto h-auto">
            <TabsTrigger value="profile" className="text-xs sm:text-sm py-2 sm:py-2.5">Profile</TabsTrigger>
            <TabsTrigger value="notifications" className="text-xs sm:text-sm py-2 sm:py-2.5">
              <span className="hidden sm:inline">Notifications</span>
              <span className="sm:hidden">Notifs</span>
            </TabsTrigger>
            <TabsTrigger value="security" className="text-xs sm:text-sm py-2 sm:py-2.5">Security</TabsTrigger>
            <TabsTrigger value="appearance" className="text-xs sm:text-sm py-2 sm:py-2.5">
              <span className="hidden sm:inline">Appearance</span>
              <span className="sm:hidden">Display</span>
            </TabsTrigger>
          </TabsList>

          {/* Profile Settings */}
          <TabsContent value="profile">
            <Card className="p-4 sm:p-6 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h3 className="text-gray-800 dark:text-gray-100">Edit Profile</h3>
                {!isEditing && (
                  <Button
                    onClick={() => setIsEditing(true)}
                    variant="outline"
                    size="sm"
                    className="border-gray-200 dark:border-gray-700"
                  >
                    <User className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                )}
              </div>

              <div className="space-y-4 sm:space-y-6">
                {/* Profile Picture Section */}
                <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 pb-4 sm:pb-6 border-b border-gray-200 dark:border-gray-700">
                  <Avatar className="w-24 h-24 sm:w-32 sm:h-32">
                    {editedProfile.profilePicture ? (
                      <AvatarImage src={editedProfile.profilePicture} alt={`${editedProfile.firstName} ${editedProfile.lastName}`} />
                    ) : (
                      <AvatarFallback className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white text-2xl sm:text-3xl">
                        {editedProfile.firstName.charAt(0)}{editedProfile.lastName.charAt(0)}
                      </AvatarFallback>
                    )}
                  </Avatar>
                  <div className="flex-1 text-center sm:text-left">
                    <h4 className="text-gray-800 dark:text-gray-100 mb-2">Profile Picture</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      Upload a PNG, JPG, or GIF file (max 5MB)
                    </p>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                      <Button
                        onClick={() => fileInputRef.current?.click()}
                        disabled={!isEditing}
                        size="sm"
                        className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white"
                      >
                        <Camera className="w-4 h-4 mr-2" />
                        Upload Photo
                      </Button>
                      {editedProfile.profilePicture && isEditing && (
                        <Button
                          onClick={handleRemoveProfilePicture}
                          variant="outline"
                          size="sm"
                          className="border-gray-200 dark:border-gray-700"
                        >
                          <X className="w-4 h-4 mr-2" />
                          Remove
                        </Button>
                      )}
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/jpg,image/gif"
                      onChange={handleProfilePictureChange}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Personal Information */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      value={editedProfile.firstName}
                      onChange={(e) => setEditedProfile({ ...editedProfile, firstName: e.target.value })}
                      disabled={!isEditing}
                      className="mt-2 dark:bg-gray-700 dark:border-gray-700"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={editedProfile.lastName}
                      onChange={(e) => setEditedProfile({ ...editedProfile, lastName: e.target.value })}
                      disabled={!isEditing}
                      className="mt-2 dark:bg-gray-700 dark:border-gray-700"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={editedProfile.email}
                    onChange={(e) => setEditedProfile({ ...editedProfile, email: e.target.value })}
                    disabled={!isEditing}
                    className="mt-2 dark:bg-gray-700 dark:border-gray-700"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={editedProfile.phone}
                      onChange={(e) => setEditedProfile({ ...editedProfile, phone: e.target.value })}
                      disabled={!isEditing}
                      className="mt-2 dark:bg-gray-700 dark:border-gray-700"
                    />
                  </div>
                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={editedProfile.location}
                      onChange={(e) => setEditedProfile({ ...editedProfile, location: e.target.value })}
                      disabled={!isEditing}
                      className="mt-2 dark:bg-gray-700 dark:border-gray-700"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="jobTitle">Job Title</Label>
                  <Input
                    id="jobTitle"
                    value={editedProfile.jobTitle}
                    onChange={(e) => setEditedProfile({ ...editedProfile, jobTitle: e.target.value })}
                    disabled={!isEditing}
                    className="mt-2 dark:bg-gray-700 dark:border-gray-700"
                  />
                </div>

                <div>
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    value={editedProfile.bio}
                    onChange={(e) => setEditedProfile({ ...editedProfile, bio: e.target.value })}
                    disabled={!isEditing}
                    rows={4}
                    className="mt-2 dark:bg-gray-700 dark:border-gray-700"
                  />
                </div>

                {isEditing && (
                  <div className="flex justify-end gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <Button
                      onClick={handleCancelEdit}
                      variant="outline"
                      className="border-gray-200 dark:border-gray-700"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleSaveProfile}
                      className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white"
                    >
                      Save Changes
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>

          {/* Notifications Settings */}
          <TabsContent value="notifications">
            <Card className="p-4 sm:p-6 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
              <h3 className="text-gray-800 dark:text-gray-100 mb-6">Notification Preferences</h3>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="text-gray-800 dark:text-gray-100">Email Notifications</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Receive notifications via email</p>
                    </div>
                  </div>
                  <Switch
                    checked={emailNotifications}
                    onCheckedChange={setEmailNotifications}
                  />
                </div>

                <Separator className="dark:bg-gray-700" />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="text-gray-800 dark:text-gray-100">Push Notifications</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Receive push notifications in browser</p>
                    </div>
                  </div>
                  <Switch
                    checked={pushNotifications}
                    onCheckedChange={setPushNotifications}
                  />
                </div>

                <Separator className="dark:bg-gray-700" />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Volume2 className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="text-gray-800 dark:text-gray-100">Sound Alerts</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Play sound for new messages and calls</p>
                    </div>
                  </div>
                  <Switch checked={soundEnabled} onCheckedChange={setSoundEnabled} />
                </div>

                <Separator className="dark:bg-gray-700" />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="text-gray-800 dark:text-gray-100">SMS Notifications</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Receive text message alerts</p>
                    </div>
                  </div>
                  <Switch />
                </div>

                <Separator className="dark:bg-gray-700" />

                <div>
                  <Label htmlFor="notificationFrequency">Notification Frequency</Label>
                  <Select defaultValue="instant">
                    <SelectTrigger className="mt-2 dark:bg-gray-700 dark:border-gray-700">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="instant">Instant</SelectItem>
                      <SelectItem value="hourly">Hourly Digest</SelectItem>
                      <SelectItem value="daily">Daily Digest</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Security Settings */}
          <TabsContent value="security">
            <Card className="p-4 sm:p-6 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
              <h3 className="text-gray-800 dark:text-gray-100 mb-6">Security Settings</h3>

              <div className="space-y-6">
                <div>
                  <Label htmlFor="currentPassword">Current Password</Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    placeholder="Enter current password"
                    className="mt-2 dark:bg-gray-700 dark:border-gray-700"
                  />
                </div>

                <div>
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    placeholder="Enter new password"
                    className="mt-2 dark:bg-gray-700 dark:border-gray-700"
                  />
                </div>

                <div>
                  <Label htmlFor="confirmPassword">Confirm New Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm new password"
                    className="mt-2 dark:bg-gray-700 dark:border-gray-700"
                  />
                </div>

                <Button 
                  onClick={handleUpdatePassword}
                  className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white shadow-sm"
                >
                  Update Password
                </Button>

                <Separator className="bg-gray-100 dark:bg-gray-700" />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Lock className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="text-gray-800 dark:text-gray-100">Two-Factor Authentication</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Add an extra layer of security</p>
                    </div>
                  </div>
                  <Button variant="outline" className="border-gray-200 dark:border-gray-700">Enable</Button>
                </div>

                <Separator className="bg-gray-100 dark:bg-gray-700" />

                <div>
                  <h4 className="text-gray-800 dark:text-gray-100 mb-3">Active Sessions</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-slate-50 dark:from-gray-700 dark:to-gray-700 rounded-xl border border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-3">
                        <Monitor className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        <div>
                          <p className="text-sm text-gray-800 dark:text-gray-100">Current Session - Chrome on Windows</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">Last active: Now</p>
                        </div>
                      </div>
                      <Badge className="bg-emerald-50 text-emerald-700 border-0">Active</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Appearance Settings */}
          <TabsContent value="appearance">
            <Card className="p-4 sm:p-6 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
              <h3 className="text-gray-800 dark:text-gray-100 mb-6">Appearance Settings</h3>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Monitor className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="text-gray-800 dark:text-gray-100">Dark Mode</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Switch to dark theme</p>
                    </div>
                  </div>
                  <Switch checked={darkMode} onCheckedChange={onDarkModeToggle} />
                </div>

                <Separator className="dark:bg-gray-700" />

                <div>
                  <Label htmlFor="language">Language</Label>
                  <Select defaultValue="en">
                    <SelectTrigger className="mt-2 dark:bg-gray-700 dark:border-gray-700">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Spanish</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                      <SelectItem value="de">German</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="dateFormat">Date Format</Label>
                  <Select defaultValue="mdy">
                    <SelectTrigger className="mt-2 dark:bg-gray-700 dark:border-gray-700">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mdy">MM/DD/YYYY</SelectItem>
                      <SelectItem value="dmy">DD/MM/YYYY</SelectItem>
                      <SelectItem value="ymd">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="timeFormat">Time Format</Label>
                  <Select defaultValue="12">
                    <SelectTrigger className="mt-2 dark:bg-gray-700 dark:border-gray-700">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="12">12-hour</SelectItem>
                      <SelectItem value="24">24-hour</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
