import { useState, useRef, useEffect } from 'react';
import { Send, Search, Phone, Video, MoreVertical, Paperclip, Smile, Trash2, X, Image as ImageIcon, UserPlus, Users, Mic, PhoneOff, VideoOff, MessageSquare, ArrowLeft, Menu, Edit2, Check } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { toast } from 'sonner';

interface Message {
  id: number;
  sender: 'customer' | 'agent' | 'group';
  text?: string;
  image?: string;
  time: string;
  senderName?: string;
  edited?: boolean;
}

interface Conversation {
  id: number;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  status: 'escalated' | 'resolved' | 'pending';
  avatar: string;
  messages: Message[];
  isGroup?: boolean;
  members?: string[];
}

interface ChatProps {
  onUnreadCountChange?: (count: number) => void;
  onViewUserInfo?: (userData: any) => void;
  initialContactName?: string;
  onStartCall?: (contactName: string, isGroup: boolean) => void;
  onOpenMobileMenu?: () => void;
}

export function Chat({ onUnreadCountChange, onViewUserInfo, initialContactName, onStartCall, onOpenMobileMenu }: ChatProps = {}) {
  const [selectedChat, setSelectedChat] = useState<number>(-1);
  const [message, setMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showAddContactDialog, setShowAddContactDialog] = useState(false);
  const [showCreateGroupDialog, setShowCreateGroupDialog] = useState(false);
  const [isVoiceCall, setIsVoiceCall] = useState(false);
  const [isVideoCall, setIsVideoCall] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [editingMessageId, setEditingMessageId] = useState<number | null>(null);
  const [editedMessageText, setEditedMessageText] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const processedContactRef = useRef<string | null>(null);
  
  // New contact form state
  const [newContactName, setNewContactName] = useState(initialContactName || '');
  const [newContactStatus, setNewContactStatus] = useState<'pending' | 'escalated' | 'resolved'>('pending');
  const [newContactInitialMessage, setNewContactInitialMessage] = useState('');
  
  // Group chat form state
  const [groupName, setGroupName] = useState('');
  const [selectedMembers, setSelectedMembers] = useState<number[]>([]);

  // Default conversations
  const defaultConversations: Conversation[] = [
    {
      id: 1,
      name: 'Bob Johnson',
      lastMessage: 'Thanks for your help!',
      time: '09:15 AM',
      unread: 2,
      status: 'escalated',
      avatar: 'B',
      messages: [
        {
          id: 1,
          sender: 'customer',
          text: 'Hi, I need help with my account',
          time: '09:10 AM',
        },
        {
          id: 2,
          sender: 'agent',
          text: "Hello! I'd be happy to help you with your account. What seems to be the issue?",
          time: '09:11 AM',
        },
        {
          id: 3,
          sender: 'customer',
          text: "I can't access my dashboard",
          time: '09:12 AM',
        },
        {
          id: 4,
          sender: 'agent',
          text: 'I understand. Let me check that for you. Can you tell me your account email?',
          time: '09:13 AM',
        },
        {
          id: 5,
          sender: 'customer',
          text: 'bob.johnson@email.com',
          time: '09:14 AM',
        },
        {
          id: 6,
          sender: 'agent',
          text: "Thank you! I've located your account. I can see there was a temporary lock. I'm resolving this now.",
          time: '09:15 AM',
        },
      ],
    },
    {
      id: 2,
      name: 'Alice Smith',
      lastMessage: 'Can you help me with...',
      time: '08:45 AM',
      unread: 0,
      status: 'resolved',
      avatar: 'A',
      messages: [
        {
          id: 1,
          sender: 'customer',
          text: 'Can you help me with my billing?',
          time: '08:40 AM',
        },
        {
          id: 2,
          sender: 'agent',
          text: 'Of course! What billing question do you have?',
          time: '08:41 AM',
        },
        {
          id: 3,
          sender: 'customer',
          text: 'I was charged twice this month',
          time: '08:42 AM',
        },
        {
          id: 4,
          sender: 'agent',
          text: "I see the duplicate charge. I've issued a refund that will appear in 3-5 business days.",
          time: '08:45 AM',
        },
      ],
    },
    {
      id: 3,
      name: 'Charlie Brown',
      lastMessage: 'I need assistance',
      time: 'Yesterday',
      unread: 1,
      status: 'pending',
      avatar: 'C',
      messages: [
        {
          id: 1,
          sender: 'customer',
          text: 'I need assistance with setting up my profile',
          time: 'Yesterday',
        },
      ],
    },
  ];

  // Initialize conversations from localStorage or use defaults
  const [conversations, setConversations] = useState<Conversation[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('agent-wallboard-conversations');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error('Failed to parse saved conversations:', e);
        }
      }
    }
    return defaultConversations;
  });

  // Auto-select first conversation on desktop
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth >= 768 && conversations.length > 0 && selectedChat < 0) {
      setSelectedChat(0);
    }
  }, [conversations]);

  // Emoji list - expanded
  const emojis = [
    '😊', '😂', '😍', '🥰', '😘', '😗', '😙', '😚',
    '🤗', '🤩', '🤔', '🤨', '😐', '😑', '😶', '🙄',
    '😏', '😣', '😥', '😮', '🤐', '😯', '😪', '😫',
    '🥱', '😴', '😌', '😛', '😜', '😝', '🤤', '😒',
    '😓', '😔', '😕', '🙃', '🤑', '😲', '☹️', '🙁',
    '😖', '😞', '😟', '😤', '😢', '😭', '😦', '😧',
    '😨', '😩', '🤯', '😬', '😰', '😱', '🥵', '🥶',
    '😳', '🤪', '😵', '🥴', '😠', '😡', '🤬', '😷',
    '🤒', '🤕', '🤢', '🤮', '🤧', '😇', '🥳', '🥺',
    '🤠', '🤡', '🤥', '🤫', '🤭', '🧐', '🤓', '😈',
    '👿', '👹', '👺', '💀', '☠️', '👻', '👽', '👾',
    '🤖', '💩', '😺', '😸', '😹', '😻', '😼', '😽',
    '🙀', '😿', '😾', '❤️', '🧡', '💛', '💚', '💙',
    '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕', '💞',
    '💓', '💗', '💖', '💘', '💝', '💟', '☮️', '✝️',
    '☪️', '🕉️', '☸️', '✡️', '🔯', '🕎', '☯️', '☦️',
    '👍', '👎', '👊', '✊', '🤛', '🤜', '🤞', '✌️',
    '🤟', '🤘', '👌', '🤌', '🤏', '👈', '👉', '👆',
    '👇', '☝️', '✋', '🤚', '🖐️', '🖖', '👋', '🤙',
    '💪', '🦾', '🖕', '✍️', '🙏', '🦶', '🦵', '🦿',
    '💋', '👄', '🦷', '👅', '👂', '🦻', '👃', '👣',
    '👁️', '👀', '🧠', '🫀', '🫁', '🦴', '👤', '👥',
    '🎉', '🎊', '🎈', '🎂', '🎁', '🏆', '🏅', '🥇',
    '🥈', '🥉', '⚽', '⚾', '🥎', '🏀', '🏐', '🏈',
    '🏉', '🎾', '🥏', '🎳', '🏏', '🏑', '🏒', '🥍',
    '🏓', '🏸', '🥊', '🥋', '🥅', '⛳', '⛸️', '🎣',
    '🔥', '💯', '✨', '🌟', '⭐', '💫', '⚡', '💥',
    '👏', '🙌', '🤝', '🙏', '✊', '👊', '🤛', '🤜'
  ];

  // Filter conversations based on search query
  const filteredConversations = conversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Save conversations to localStorage whenever they change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('agent-wallboard-conversations', JSON.stringify(conversations));
    }
  }, [conversations]);

  // Mark conversation as read when opened
  useEffect(() => {
    if (selectedChat >= 0 && conversations[selectedChat] && conversations[selectedChat].unread > 0) {
      setConversations((prevConvs) => {
        const updated = [...prevConvs];
        updated[selectedChat].unread = 0;
        return updated;
      });
    }
  }, [selectedChat]);

  // Calculate and report total unread count
  useEffect(() => {
    const totalUnread = conversations.reduce((sum, conv) => sum + conv.unread, 0);
    onUnreadCountChange?.(totalUnread);
  }, [conversations, onUnreadCountChange]);

  // Handle initial contact name changes - auto-create/open chat
  useEffect(() => {
    if (initialContactName && processedContactRef.current !== initialContactName) {
      // Mark as processed
      processedContactRef.current = initialContactName;
      
      // Check if contact already exists
      const existingConv = conversations.find(
        conv => conv.name.toLowerCase() === initialContactName.trim().toLowerCase()
      );

      if (existingConv) {
        // Open existing chat
        const index = conversations.findIndex(c => c.id === existingConv.id);
        setSelectedChat(index);
        toast.info(`Opening chat with ${initialContactName}`);
      } else {
        // Create new chat automatically
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
        const avatar = initialContactName.charAt(0).toUpperCase();

        const newConversation: Conversation = {
          id: Date.now(),
          name: initialContactName,
          lastMessage: 'New conversation',
          time: timeString,
          unread: 0,
          status: 'pending',
          avatar: avatar,
          messages: [],
          isGroup: false,
        };

        setConversations((prevConvs) => [newConversation, ...prevConvs]);
        setSelectedChat(0);
        toast.success(`Started chat with ${initialContactName}`);
      }
    }
  }, [initialContactName, conversations]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  }, [conversations, selectedChat]);

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage: Message = {
        id: Date.now(),
        sender: 'agent',
        text: message,
        time: getCurrentTime(),
      };

      setConversations((prevConvs) => {
        const updated = [...prevConvs];
        updated[selectedChat].messages.push(newMessage);
        updated[selectedChat].lastMessage = message;
        updated[selectedChat].time = getCurrentTime();
        return updated;
      });

      setMessage('');
      toast.success('Message sent');
    }
  };

  const handleEmojiClick = (emoji: string) => {
    setMessage((prev) => prev + emoji);
    setShowEmojiPicker(false);
  };

  const handleStartEdit = (messageId: number, currentText: string) => {
    setEditingMessageId(messageId);
    setEditedMessageText(currentText);
  };

  const handleCancelEdit = () => {
    setEditingMessageId(null);
    setEditedMessageText('');
  };

  const handleSaveEdit = () => {
    if (editedMessageText.trim() && editingMessageId !== null) {
      setConversations((prevConvs) => {
        const updated = [...prevConvs];
        const messageIndex = updated[selectedChat].messages.findIndex(m => m.id === editingMessageId);
        
        if (messageIndex !== -1) {
          updated[selectedChat].messages[messageIndex] = {
            ...updated[selectedChat].messages[messageIndex],
            text: editedMessageText,
            edited: true,
          };
          
          // Update last message if it was the edited one
          if (messageIndex === updated[selectedChat].messages.length - 1) {
            updated[selectedChat].lastMessage = editedMessageText;
          }
        }
        
        return updated;
      });

      setEditingMessageId(null);
      setEditedMessageText('');
      toast.success('Message updated');
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newMessage: Message = {
          id: Date.now(),
          sender: 'agent',
          image: reader.result as string,
          time: getCurrentTime(),
        };

        setConversations((prevConvs) => {
          const updated = [...prevConvs];
          updated[selectedChat].messages.push(newMessage);
          updated[selectedChat].lastMessage = '📷 Image';
          updated[selectedChat].time = getCurrentTime();
          return updated;
        });

        toast.success('Image sent');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteConversation = () => {
    if (selectedChat < 0 || !conversations[selectedChat]) return;
    
    const conversationName = conversations[selectedChat].name;
    
    setConversations((prevConvs) => {
      const updated = prevConvs.filter((_, index) => index !== selectedChat);
      return updated;
    });

    // Select the first conversation if available, otherwise reset
    if (conversations.length > 1) {
      setSelectedChat(0);
    } else {
      setSelectedChat(-1);
    }

    toast.success(`Conversation with ${conversationName} deleted`);
  };

  const handleVoiceCall = () => {
    if (isVoiceCall) {
      setIsVoiceCall(false);
      toast.success('Voice call ended');
    } else {
      const currentConv = conversations[selectedChat];
      setIsVoiceCall(true);
      setIsVideoCall(false); // End video call if active
      
      // Start call in Dashboard
      if (onStartCall) {
        onStartCall(currentConv.name, currentConv.isGroup || false);
      }
      
      toast.success(`Voice call started with ${currentConv.name}`);
    }
  };

  const handleVideoCall = () => {
    if (isVideoCall) {
      setIsVideoCall(false);
      toast.success('Video call ended');
    } else {
      const currentConv = conversations[selectedChat];
      setIsVideoCall(true);
      setIsVoiceCall(false); // End voice call if active
      
      // Start call in Dashboard
      if (onStartCall) {
        onStartCall(currentConv.name, currentConv.isGroup || false);
      }
      
      toast.success(`Video call started with ${currentConv.name}`);
    }
  };

  const handleVoiceRecording = () => {
    if (selectedChat < 0 || !conversations[selectedChat]) return;
    
    if (isRecording) {
      setIsRecording(false);
      toast.success('Voice message sent');
      
      // Send a voice message
      const newMessage: Message = {
        id: Date.now(),
        sender: 'agent',
        text: '🎤 Voice message',
        time: getCurrentTime(),
      };

      setConversations((prevConvs) => {
        const updated = [...prevConvs];
        if (updated[selectedChat]) {
          updated[selectedChat].messages.push(newMessage);
          updated[selectedChat].lastMessage = '🎤 Voice message';
          updated[selectedChat].time = getCurrentTime();
        }
        return updated;
      });
    } else {
      setIsRecording(true);
      toast.info('Recording voice message...');
    }
  };

  const handleAddContact = () => {
    if (!newContactName.trim()) {
      toast.error('Please enter a contact name');
      return;
    }

    // Check if contact already exists
    const existingConv = conversations.find(
      conv => conv.name.toLowerCase() === newContactName.trim().toLowerCase()
    );

    if (existingConv) {
      const index = conversations.findIndex(c => c.id === existingConv.id);
      setSelectedChat(index);
      setShowAddContactDialog(false);
      toast.info(`Opening existing chat with ${newContactName}`);
      return;
    }

    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    const avatar = newContactName.charAt(0).toUpperCase();
    
    const initialMessages: Message[] = [];
    
    if (newContactInitialMessage.trim()) {
      initialMessages.push({
        id: Date.now(),
        sender: 'customer',
        text: newContactInitialMessage,
        time: timeString,
      });
    }

    const newConversation: Conversation = {
      id: Date.now(),
      name: newContactName,
      lastMessage: newContactInitialMessage.trim() || 'New conversation',
      time: timeString,
      unread: newContactInitialMessage.trim() ? 1 : 0,
      status: newContactStatus,
      avatar: avatar,
      messages: initialMessages,
      isGroup: false,
    };

    setConversations((prevConvs) => [newConversation, ...prevConvs]);
    setSelectedChat(0);
    
    // Reset form
    setNewContactName('');
    setNewContactStatus('pending');
    setNewContactInitialMessage('');
    setShowAddContactDialog(false);
    
    toast.success(`Contact ${newContactName} added successfully`);
  };

  const handleCreateGroup = () => {
    if (!groupName.trim()) {
      toast.error('Please enter a group name');
      return;
    }

    if (selectedMembers.length === 0) {
      toast.error('Please select at least one member');
      return;
    }

    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    const avatar = groupName.charAt(0).toUpperCase();
    
    const memberNames = selectedMembers.map(id => conversations.find(c => c.id === id)?.name).filter(Boolean);

    const newGroupConversation: Conversation = {
      id: Date.now(),
      name: groupName,
      lastMessage: 'Group created',
      time: timeString,
      unread: 0,
      status: 'pending',
      avatar: avatar,
      messages: [],
      isGroup: true,
      members: memberNames as string[],
    };

    setConversations((prevConvs) => [newGroupConversation, ...prevConvs]);
    setSelectedChat(0);
    
    // Reset form
    setGroupName('');
    setSelectedMembers([]);
    setShowCreateGroupDialog(false);
    
    toast.success(`Group "${groupName}" created successfully`);
  };

  // Handle case when no conversations exist
  if (conversations.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-950 dark:to-gray-900">
        <div className="text-center">
          <h3 className="text-gray-800 dark:text-gray-100 mb-2">No conversations</h3>
          <p className="text-gray-600 dark:text-gray-400">All conversations have been deleted</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-950 dark:to-gray-900 overflow-hidden">
      {/* Custom Mobile Chat Header - Only visible when chat is selected on mobile */}
      {selectedChat >= 0 && conversations[selectedChat] && (
        <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 px-4 py-3 flex items-center gap-3 shadow-sm">
          {/* Hamburger Menu Button */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-10 w-10 flex-shrink-0"
            onClick={onOpenMobileMenu}
          >
            <Menu className="h-6 w-6 text-gray-700 dark:text-gray-300" />
          </Button>

          {/* Contact Avatar and Info */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Avatar className="w-10 h-10 flex-shrink-0 shadow-sm">
              <AvatarFallback className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white">
                {conversations[selectedChat].avatar}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h3 className="text-gray-800 dark:text-gray-200 truncate text-sm font-medium">
                {conversations[selectedChat].name}
              </h3>
              <p className="text-xs text-emerald-600 dark:text-emerald-400">
                {conversations[selectedChat].isGroup ? 'Group Chat' : 'Active'}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1 flex-shrink-0">
            {/* Phone Button */}
            <Button 
              variant="ghost" 
              size="icon" 
              className={`h-10 w-10 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${
                isVoiceCall ? 'bg-green-100 dark:bg-green-900/30' : ''
              }`}
              onClick={handleVoiceCall}
            >
              {isVoiceCall ? (
                <PhoneOff className="w-5 h-5 text-red-600 dark:text-red-400" />
              ) : (
                <Phone className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              )}
            </Button>

            {/* Video Button */}
            <Button 
              variant="ghost" 
              size="icon" 
              className={`h-10 w-10 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${
                isVideoCall ? 'bg-green-100 dark:bg-green-900/30' : ''
              }`}
              onClick={handleVideoCall}
            >
              {isVideoCall ? (
                <VideoOff className="w-5 h-5 text-red-600 dark:text-red-400" />
              ) : (
                <Video className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              )}
            </Button>
          </div>
        </div>
      )}

      {/* Spacer for mobile chat header */}
      {selectedChat >= 0 && conversations[selectedChat] && (
        <div className="md:hidden h-[57px]" />
      )}

      {/* Conversations List - hidden on mobile when chat is selected */}
      <div className={`${selectedChat >= 0 && conversations[selectedChat] ? 'hidden md:flex' : 'flex'} w-full md:w-80 bg-white dark:bg-gray-950 border-r border-gray-100 dark:border-gray-800 flex-col shadow-sm`}>
        {/* Mobile Header for Conversations List */}
        <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 px-4 py-3 flex items-center gap-3 shadow-sm">
          {/* Hamburger Menu Button */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-10 w-10 flex-shrink-0"
            onClick={onOpenMobileMenu}
          >
            <Menu className="h-6 w-6 text-gray-700 dark:text-gray-300" />
          </Button>

          {/* Title */}
          <h2 className="flex-1 text-gray-800 dark:text-gray-200">Messages</h2>
        </div>

        {/* Spacer for mobile header */}
        <div className="md:hidden h-[57px]" />

        <div className="p-4 sm:p-5 border-b border-gray-100 dark:border-gray-800">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-800 dark:text-gray-200">Messages</h2>
            <div className="flex gap-2">
              <Dialog open={showCreateGroupDialog} onOpenChange={setShowCreateGroupDialog}>
                <DialogTrigger asChild>
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="border-gray-200 dark:border-gray-700"
                  >
                    <Users className="w-4 h-4 sm:mr-1" />
                    <span className="hidden sm:inline">Group</span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-[95vw] sm:max-w-[425px] max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Create Group Chat</DialogTitle>
                    <DialogDescription>
                      Create a new group conversation. Select members to add to the group.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="group-name">Group Name</Label>
                      <Input
                        id="group-name"
                        placeholder="e.g., Support Team"
                        value={groupName}
                        onChange={(e) => setGroupName(e.target.value)}
                        className="border-gray-200 dark:border-gray-700"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label>Select Members</Label>
                      <ScrollArea className="h-48 border border-gray-200 dark:border-gray-700 rounded-lg p-3">
                        {conversations.filter(conv => !conv.isGroup).map((conv) => (
                          <div key={conv.id} className="flex items-center gap-2 mb-3">
                            <Checkbox
                              checked={selectedMembers.includes(conv.id)}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setSelectedMembers([...selectedMembers, conv.id]);
                                } else {
                                  setSelectedMembers(selectedMembers.filter(id => id !== conv.id));
                                }
                              }}
                            />
                            <Avatar className="w-8 h-8">
                              <AvatarFallback className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white text-xs">
                                {conv.avatar}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm text-gray-800 dark:text-gray-200">{conv.name}</span>
                          </div>
                        ))}
                      </ScrollArea>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button 
                      variant="outline" 
                      onClick={() => setShowCreateGroupDialog(false)}
                    >
                      Cancel
                    </Button>
                    <Button 
                      onClick={handleCreateGroup}
                      className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white"
                    >
                      Create Group
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog open={showAddContactDialog} onOpenChange={setShowAddContactDialog}>
                <DialogTrigger asChild>
                  <Button 
                    size="sm" 
                    className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white shadow-sm"
                  >
                    <UserPlus className="w-4 h-4 sm:mr-1" />
                    <span className="hidden sm:inline">Add</span>
                  </Button>
                </DialogTrigger>
              <DialogContent className="max-w-[95vw] sm:max-w-[425px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Add New Contact</DialogTitle>
                  <DialogDescription>
                    Create a new conversation with a contact. Fill in the details below.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="contact-name">Contact Name</Label>
                    <Input
                      id="contact-name"
                      placeholder="e.g., John Doe"
                      value={newContactName}
                      onChange={(e) => setNewContactName(e.target.value)}
                      className="border-gray-200 dark:border-gray-700"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="contact-status">Status</Label>
                    <Select value={newContactStatus} onValueChange={(value: any) => setNewContactStatus(value)}>
                      <SelectTrigger id="contact-status" className="border-gray-200 dark:border-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="escalated">Escalated</SelectItem>
                        <SelectItem value="resolved">Resolved</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="initial-message">Initial Message (Optional)</Label>
                    <Input
                      id="initial-message"
                      placeholder="e.g., Hi, I need help with..."
                      value={newContactInitialMessage}
                      onChange={(e) => setNewContactInitialMessage(e.target.value)}
                      className="border-gray-200 dark:border-gray-700"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowAddContactDialog(false)}
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleAddContact}
                    className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white"
                  >
                    Add Contact
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
            <Input
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700"
            />
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-2">
            {filteredConversations.length === 0 ? (
              <div className="p-4 text-center text-gray-500 dark:text-gray-400 text-sm">
                No conversations found
              </div>
            ) : (
              filteredConversations.map((conv, index) => {
                // Find the actual index in the full conversations array
                const actualIndex = conversations.findIndex(c => c.id === conv.id);
                return (
                  <div
                    key={conv.id}
                    onClick={() => setSelectedChat(actualIndex)}
                    className={`p-3 rounded-xl mb-2 cursor-pointer transition-all ${
                      selectedChat === actualIndex
                        ? 'bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/30 dark:to-indigo-900/30 shadow-sm'
                        : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white">
                          {conv.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-1">
                          <div className="flex items-center gap-1">
                            <h4 className="text-sm text-gray-800 dark:text-gray-200">{conv.name}</h4>
                            {conv.isGroup && (
                              <Users className="w-3 h-3 text-gray-500 dark:text-gray-400" />
                            )}
                          </div>
                          <span className="text-xs text-gray-500 dark:text-gray-400">{conv.time}</span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{conv.lastMessage}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge
                            variant="secondary"
                            className={`text-xs ${
                              conv.status === 'escalated'
                                ? 'bg-orange-100 text-orange-700'
                                : conv.status === 'resolved'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-blue-100 text-blue-700'
                            }`}
                          >
                            {conv.status}
                          </Badge>
                          {conv.unread > 0 && (
                            <Badge className="bg-pink-500 hover:bg-pink-600 rounded-full w-5 h-5 flex items-center justify-center p-0 text-xs">
                              {conv.unread}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Chat Area - show on mobile only when chat is selected */}
      <div className={`${selectedChat >= 0 && conversations[selectedChat] ? 'flex' : 'hidden md:flex'} flex-1 flex-col min-h-0`}>
        {selectedChat >= 0 && conversations[selectedChat] ? (
          <>
        {/* Chat Header - Fixed */}
        <div className="bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 p-3 sm:p-4 flex items-center gap-2 shadow-sm flex-shrink-0">
          {/* Back button for mobile */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden flex-shrink-0 h-10 w-10 hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => setSelectedChat(-1)}
          >
            <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </Button>

          {/* Contact Info - Clickable */}
          <div 
            className="flex items-center gap-2 sm:gap-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg px-2 sm:px-3 py-2 transition-colors flex-1 min-w-0"
            onClick={() => {
              const conv = conversations[selectedChat];
              if (!conv) return;
              const userData = {
                id: conv.id,
                firstName: conv.name.split(' ')[0],
                lastName: conv.name.split(' ')[1] || '',
                status: conv.status === 'escalated' ? 'Busy' : conv.status === 'resolved' ? 'Available' : 'Break' as 'Available' | 'Busy' | 'Break' | 'Crak' | 'Offline',
                role: 'Customer',
                extension: `${1000 + conv.id}`,
                email: `${conv.name.toLowerCase().replace(' ', '.')}@email.com`,
                phone: `+1 (555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
                location: 'New York, USA',
                joinDate: 'Jan 2024',
                currentActivity: conv.lastMessage,
                avatar: conv.avatar,
                bio: `Customer seeking assistance with their account and services.`,
                department: 'Customer',
              };
              onViewUserInfo?.(userData);
            }}
          >
            <Avatar className="w-9 h-9 sm:w-10 sm:h-10 shadow-sm flex-shrink-0">
              <AvatarFallback className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white">
                {conversations[selectedChat].avatar}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <h3 className="text-gray-800 dark:text-gray-200 truncate text-sm sm:text-base font-medium">
                {conversations[selectedChat].name}
                {conversations[selectedChat].isGroup && (
                  <span className="text-xs ml-2 text-gray-500 dark:text-gray-400 font-normal">
                    ({conversations[selectedChat].members?.length || 0} members)
                  </span>
                )}
              </h3>
              <p className="text-xs text-emerald-600 dark:text-emerald-400">
                {conversations[selectedChat].isGroup ? 'Group Chat' : 'Active'}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1 flex-shrink-0">
            {/* Phone Button */}
            <Button 
              variant="ghost" 
              size="icon" 
              className={`h-10 w-10 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${
                isVoiceCall ? 'bg-green-100 dark:bg-green-900/30' : ''
              }`}
              onClick={handleVoiceCall}
              title={isVoiceCall ? 'End voice call' : 'Start voice call'}
            >
              {isVoiceCall ? (
                <PhoneOff className="w-5 h-5 text-red-600 dark:text-red-400" />
              ) : (
                <Phone className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              )}
            </Button>

            {/* Video Button */}
            <Button 
              variant="ghost" 
              size="icon" 
              className={`h-10 w-10 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${
                isVideoCall ? 'bg-green-100 dark:bg-green-900/30' : ''
              }`}
              onClick={handleVideoCall}
              title={isVideoCall ? 'End video call' : 'Start video call'}
            >
              {isVideoCall ? (
                <VideoOff className="w-5 h-5 text-red-600 dark:text-red-400" />
              ) : (
                <Video className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              )}
            </Button>
            
            {/* More Options - Hidden on small mobile */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="hidden sm:flex h-10 w-10 hover:bg-gray-100 dark:hover:bg-gray-800"
                  title="More options"
                >
                  <MoreVertical className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem
                  onClick={handleDeleteConversation}
                  className="text-red-600 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-900/20 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Conversation
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Call Status Banner */}
        {(isVoiceCall || isVideoCall) && (
          <div className="bg-green-500 dark:bg-green-600 text-white px-3 sm:px-4 py-2 sm:py-3 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              {isVideoCall ? (
                <Video className="w-4 h-4 sm:w-5 sm:h-5 animate-pulse flex-shrink-0" />
              ) : (
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 animate-pulse flex-shrink-0" />
              )}
              <span className="text-sm sm:text-base font-medium truncate">
                {isVideoCall ? 'Video' : 'Voice'} call in progress
                <span className="hidden sm:inline"> with {conversations[selectedChat].name}</span>
              </span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-green-600 dark:hover:bg-green-700 text-xs sm:text-sm flex-shrink-0"
              onClick={isVideoCall ? handleVideoCall : handleVoiceCall}
            >
              End
            </Button>
          </div>
        )}

        {/* Messages - Scrollable Area */}
        <div ref={messagesContainerRef} className="flex-1 overflow-y-auto bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-950 dark:to-gray-900">
          <div className="p-3 sm:p-4 lg:p-6">
            <div className="space-y-3 sm:space-y-4 max-w-4xl mx-auto">
              {conversations[selectedChat].messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'agent' ? 'justify-end' : 'justify-start'} group`}
                >
                  <div className="relative flex items-start gap-2">
                    {/* Message content */}
                    <div
                      className={`max-w-[85%] sm:max-w-md ${
                        msg.sender === 'agent'
                          ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-md'
                          : 'bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 shadow-sm border border-gray-100 dark:border-gray-800'
                      } rounded-2xl px-3 py-2 sm:px-4 sm:py-3 relative`}
                    >
                      {editingMessageId === msg.id ? (
                        // Edit mode
                        <div className="space-y-2">
                          <Input
                            value={editedMessageText}
                            onChange={(e) => setEditedMessageText(e.target.value)}
                            onKeyPress={(e) => {
                              if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSaveEdit();
                              } else if (e.key === 'Escape') {
                                handleCancelEdit();
                              }
                            }}
                            className="bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 text-xs sm:text-sm"
                            autoFocus
                          />
                          <div className="flex gap-2 justify-end">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={handleCancelEdit}
                              className="h-7 text-xs bg-white/20 hover:bg-white/30"
                            >
                              <X className="h-3 w-3 mr-1" />
                              Cancel
                            </Button>
                            <Button
                              size="sm"
                              onClick={handleSaveEdit}
                              className="h-7 text-xs bg-white text-purple-600 hover:bg-gray-100"
                            >
                              <Check className="h-3 w-3 mr-1" />
                              Save
                            </Button>
                          </div>
                        </div>
                      ) : (
                        // View mode
                        <>
                          {msg.image ? (
                            <div className="mb-2">
                              <img
                                src={msg.image}
                                alt="Uploaded"
                                className="rounded-lg max-w-full h-auto"
                              />
                            </div>
                          ) : (
                            <p className="text-xs sm:text-sm whitespace-pre-wrap break-words">{msg.text}</p>
                          )}
                          <div className="flex items-center gap-2 mt-1">
                            <p
                              className={`text-xs ${
                                msg.sender === 'agent' ? 'text-purple-100' : 'text-gray-500 dark:text-gray-400'
                              }`}
                            >
                              {msg.time}
                            </p>
                            {msg.edited && (
                              <span
                                className={`text-xs italic ${
                                  msg.sender === 'agent' ? 'text-purple-200' : 'text-gray-400 dark:text-gray-500'
                                }`}
                              >
                                (edited)
                              </span>
                            )}
                          </div>
                        </>
                      )}
                    </div>

                    {/* Message options menu - only for agent messages with text */}
                    {msg.sender === 'agent' && msg.text && editingMessageId !== msg.id && (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                          >
                            <MoreVertical className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                          <DropdownMenuItem
                            onClick={() => handleStartEdit(msg.id, msg.text || '')}
                            className="cursor-pointer"
                          >
                            <Edit2 className="w-4 h-4 mr-2" />
                            Edit Message
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => {
                              setConversations((prevConvs) => {
                                const updated = [...prevConvs];
                                updated[selectedChat].messages = updated[selectedChat].messages.filter(m => m.id !== msg.id);
                                
                                // Update last message if needed
                                if (updated[selectedChat].messages.length > 0) {
                                  const lastMsg = updated[selectedChat].messages[updated[selectedChat].messages.length - 1];
                                  updated[selectedChat].lastMessage = lastMsg.text || 'Image';
                                } else {
                                  updated[selectedChat].lastMessage = 'No messages';
                                }
                                
                                return updated;
                              });
                              toast.success('Message deleted');
                            }}
                            className="text-red-600 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-900/20 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Message Input - Fixed */}
        <div className="bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 p-3 sm:p-4 lg:p-5 shadow-sm flex-shrink-0">
          <div className="max-w-4xl mx-auto flex items-center gap-1 sm:gap-2">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/*"
              className="hidden"
            />
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-gray-100 dark:hover:bg-gray-800 h-9 w-9 sm:h-10 sm:w-10"
              onClick={() => fileInputRef.current?.click()}
            >
              <Paperclip className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 dark:text-gray-400" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className={`hover:bg-gray-100 dark:hover:bg-gray-800 h-9 w-9 sm:h-10 sm:w-10 ${isRecording ? 'bg-red-100 dark:bg-red-900/30' : ''}`}
              onClick={handleVoiceRecording}
            >
              <Mic className={`w-4 h-4 sm:w-5 sm:h-5 ${isRecording ? 'text-red-600 dark:text-red-400 animate-pulse' : 'text-gray-600 dark:text-gray-400'}`} />
            </Button>
            
            <Input
              placeholder="Type message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1 border-gray-200 dark:border-gray-700 dark:bg-gray-800 text-sm"
            />
            
            <Popover open={showEmojiPicker} onOpenChange={setShowEmojiPicker}>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-gray-100 dark:hover:bg-gray-800 h-9 w-9 sm:h-10 sm:w-10">
                  <Smile className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 dark:text-gray-400" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[280px] sm:w-[400px] p-2 max-h-[300px] sm:max-h-[400px] overflow-y-auto" align="end">
                <div className="grid grid-cols-6 sm:grid-cols-8 gap-1">
                  {emojis.map((emoji, index) => (
                    <button
                      key={index}
                      onClick={() => handleEmojiClick(emoji)}
                      className="text-lg sm:text-xl hover:bg-gray-100 dark:hover:bg-gray-800 rounded p-1 transition-colors"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
            
            <Button
              onClick={handleSendMessage}
              className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white shadow-sm h-9 w-9 sm:h-10 sm:w-10 p-0"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
        </>
        ) : (
          <div className="hidden md:flex flex-1 items-center justify-center bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-950 dark:to-gray-900">
            <div className="text-center">
              <MessageSquare className="w-16 h-16 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
              <h3 className="text-gray-600 dark:text-gray-400 mb-2">No conversation selected</h3>
              <p className="text-sm text-gray-500 dark:text-gray-500">Choose a conversation from the list to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
