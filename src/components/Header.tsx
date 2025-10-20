import { Settings as SettingsIcon, Clock, LogOut, User, HelpCircle, Mail, Menu, Users, UserCircle, Timer, LayoutGrid, MessageSquare, BookOpen, Briefcase } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { AgentProfile } from '../App';

interface HeaderProps {
  title: string;
  onLogout: () => void;
  onNavigate: (page: string) => void;
  agentProfile: AgentProfile;
}

export function Header({ title, onLogout, onNavigate, agentProfile }: HeaderProps) {
  return (
    <div className="hidden md:flex justify-between items-center mb-4 sm:mb-6 lg:mb-8">
      <div className="flex items-center gap-2 sm:gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="w-9 h-9 flex items-center justify-center rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <Menu className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuLabel className="md:hidden">Navigation</DropdownMenuLabel>
            <div className="md:hidden">
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => onNavigate('dashboard')}>
                <LayoutGrid className="w-4 h-4 mr-2" />
                <span>Dashboard</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onNavigate('chat')}>
                <MessageSquare className="w-4 h-4 mr-2" />
                <span>Messages/Chats</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onNavigate('workqueue')}>
                <Briefcase className="w-4 h-4 mr-2" />
                <span>Work Queue</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onNavigate('knowledge')}>
                <BookOpen className="w-4 h-4 mr-2" />
                <span>Knowledge Base</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
            </div>
            <DropdownMenuLabel className="hidden md:block">Quick Access</DropdownMenuLabel>
            <DropdownMenuSeparator className="hidden md:block" />
            <DropdownMenuItem onClick={() => onNavigate('team')}>
              <Users className="w-4 h-4 mr-2" />
              <span>Team Overview</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <h1 className="text-gray-800 dark:text-gray-200 text-lg sm:text-xl lg:text-2xl truncate">{title}</h1>
      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        <span className="hidden sm:inline text-gray-700 dark:text-gray-300 text-sm lg:text-base">{agentProfile.firstName} {agentProfile.lastName}</span>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="w-9 h-9 flex items-center justify-center rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <SettingsIcon className="w-5 h-5 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => onNavigate('profile')}>
              <User className="w-4 h-4 mr-2" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onNavigate('settings')}>
              <SettingsIcon className="w-4 h-4 mr-2" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => onNavigate('customers')}>
              <UserCircle className="w-4 h-4 mr-2" />
              <span>Customers</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onNavigate('timetracking')}>
              <Timer className="w-4 h-4 mr-2" />
              <span>Time Tracking</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => onNavigate('help')}>
              <HelpCircle className="w-4 h-4 mr-2" />
              <span>Help & Support</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onNavigate('contact')}>
              <Mail className="w-4 h-4 mr-2" />
              <span>Contact Us</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onLogout} className="text-red-600 focus:text-red-600 focus:bg-red-50">
              <LogOut className="w-4 h-4 mr-2" />
              <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        
        <Clock className="w-5 h-5 text-gray-400 dark:text-gray-500" />
      </div>
    </div>
  );
}
