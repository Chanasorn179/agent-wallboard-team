import { useState } from 'react';
import { Header } from './Header';
import { AgentProfile } from '../App';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Search, Phone, Mail, MapPin, Calendar, Clock, MessageSquare, User, Filter, Plus, MoreVertical } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';

interface CustomersProps {
  onLogout: () => void;
  onNavigate: (page: string) => void;
  agentProfile: AgentProfile;
}

interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  location: string;
  status: 'active' | 'pending' | 'resolved' | 'escalated';
  lastContact: string;
  totalTickets: number;
  openTickets: number;
  joinDate: string;
  notes: string;
  avatar: string;
}

export function Customers({ onLogout, onNavigate, agentProfile }: CustomersProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  // Form state
  const [newCustomerName, setNewCustomerName] = useState('');
  const [newCustomerEmail, setNewCustomerEmail] = useState('');
  const [newCustomerPhone, setNewCustomerPhone] = useState('');
  const [newCustomerLocation, setNewCustomerLocation] = useState('');
  const [newCustomerNotes, setNewCustomerNotes] = useState('');

  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: 1,
      name: 'Bob Johnson',
      email: 'bob.johnson@email.com',
      phone: '+1 (555) 234-5678',
      location: 'Los Angeles, CA',
      status: 'escalated',
      lastContact: '2 hours ago',
      totalTickets: 12,
      openTickets: 2,
      joinDate: 'Mar 2024',
      notes: 'VIP customer - priority support required',
      avatar: 'B',
    },
    {
      id: 2,
      name: 'Alice Smith',
      email: 'alice.smith@email.com',
      phone: '+1 (555) 345-6789',
      location: 'New York, NY',
      status: 'resolved',
      lastContact: '1 day ago',
      totalTickets: 8,
      openTickets: 0,
      joinDate: 'Feb 2024',
      notes: 'Always responsive, easy to work with',
      avatar: 'A',
    },
    {
      id: 3,
      name: 'Charlie Brown',
      email: 'charlie.b@email.com',
      phone: '+1 (555) 456-7890',
      location: 'Chicago, IL',
      status: 'pending',
      lastContact: '3 hours ago',
      totalTickets: 5,
      openTickets: 1,
      joinDate: 'Apr 2024',
      notes: 'New customer - requires onboarding assistance',
      avatar: 'C',
    },
    {
      id: 4,
      name: 'Diana Prince',
      email: 'diana.prince@email.com',
      phone: '+1 (555) 567-8901',
      location: 'Washington, DC',
      status: 'active',
      lastContact: '30 mins ago',
      totalTickets: 15,
      openTickets: 3,
      joinDate: 'Jan 2024',
      notes: 'Enterprise account - technical support preferred',
      avatar: 'D',
    },
    {
      id: 5,
      name: 'Ethan Hunt',
      email: 'ethan.hunt@email.com',
      phone: '+1 (555) 678-9012',
      location: 'San Francisco, CA',
      status: 'active',
      lastContact: '1 hour ago',
      totalTickets: 6,
      openTickets: 1,
      joinDate: 'Mar 2024',
      notes: 'Prefers email communication',
      avatar: 'E',
    },
  ]);

  const handleAddCustomer = () => {
    if (!newCustomerName.trim() || !newCustomerEmail.trim()) {
      toast.error('Please fill in required fields (Name and Email)');
      return;
    }

    const newCustomer: Customer = {
      id: Date.now(),
      name: newCustomerName,
      email: newCustomerEmail,
      phone: newCustomerPhone || 'N/A',
      location: newCustomerLocation || 'N/A',
      status: 'active',
      lastContact: 'Just now',
      totalTickets: 0,
      openTickets: 0,
      joinDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      notes: newCustomerNotes,
      avatar: newCustomerName.charAt(0).toUpperCase(),
    };

    setCustomers([newCustomer, ...customers]);
    setShowAddCustomer(false);
    setNewCustomerName('');
    setNewCustomerEmail('');
    setNewCustomerPhone('');
    setNewCustomerLocation('');
    setNewCustomerNotes('');
    toast.success('Customer added successfully');
  };

  const handleDeleteCustomer = (customerId: number) => {
    const customer = customers.find(c => c.id === customerId);
    setCustomers(customers.filter(c => c.id !== customerId));
    toast.success(`Customer ${customer?.name} deleted`);
  };

  const handleChatWithCustomer = (customerName: string) => {
    onNavigate('chat');
    // This will be picked up by the Chat component via the App's state
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'resolved':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'escalated':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || customer.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-50 dark:bg-gray-950">
      <Header onLogout={onLogout} onNavigate={onNavigate} agentProfile={agentProfile} />

      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-gray-900 dark:text-white mb-2">Customer Management</h1>
            <p className="text-gray-600 dark:text-gray-400">View and manage all your customers</p>
          </div>

          {/* Search and Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search customers by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800"
              />
            </div>
            
            <div className="flex gap-2">
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-[180px] bg-white dark:bg-gray-900">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                  <SelectItem value="escalated">Escalated</SelectItem>
                </SelectContent>
              </Select>

              <Dialog open={showAddCustomer} onOpenChange={setShowAddCustomer}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Customer
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Add New Customer</DialogTitle>
                    <DialogDescription>
                      Create a new customer profile. Fill in the required information.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 mt-4">
                    <div>
                      <Label htmlFor="name">Name *</Label>
                      <Input
                        id="name"
                        placeholder="John Doe"
                        value={newCustomerName}
                        onChange={(e) => setNewCustomerName(e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={newCustomerEmail}
                        onChange={(e) => setNewCustomerEmail(e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        placeholder="+1 (555) 000-0000"
                        value={newCustomerPhone}
                        onChange={(e) => setNewCustomerPhone(e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        placeholder="City, State"
                        value={newCustomerLocation}
                        onChange={(e) => setNewCustomerLocation(e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="notes">Notes</Label>
                      <Textarea
                        id="notes"
                        placeholder="Any additional information..."
                        value={newCustomerNotes}
                        onChange={(e) => setNewCustomerNotes(e.target.value)}
                        className="mt-1"
                        rows={3}
                      />
                    </div>
                    <div className="flex justify-end gap-2 pt-4">
                      <Button variant="outline" onClick={() => setShowAddCustomer(false)}>
                        Cancel
                      </Button>
                      <Button 
                        onClick={handleAddCustomer}
                        className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white"
                      >
                        Add Customer
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Customers</p>
                  <p className="text-2xl text-gray-900 dark:text-white mt-1">{customers.length}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                  <User className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
              </div>
            </Card>
            
            <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Active</p>
                  <p className="text-2xl text-gray-900 dark:text-white mt-1">
                    {customers.filter(c => c.status === 'active').length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </Card>
            
            <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
                  <p className="text-2xl text-gray-900 dark:text-white mt-1">
                    {customers.filter(c => c.status === 'pending').length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                </div>
              </div>
            </Card>
            
            <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Open Tickets</p>
                  <p className="text-2xl text-gray-900 dark:text-white mt-1">
                    {customers.reduce((sum, c) => sum + c.openTickets, 0)}
                  </p>
                </div>
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
              </div>
            </Card>
          </div>

          {/* Customer List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredCustomers.map((customer) => (
              <Card key={customer.id} className="p-5 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-md">
                      {customer.avatar}
                    </div>
                    <div>
                      <h3 className="text-gray-900 dark:text-white">{customer.name}</h3>
                      <Badge className={`mt-1 ${getStatusColor(customer.status)}`}>
                        {customer.status}
                      </Badge>
                    </div>
                  </div>
                  
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="hover:bg-gray-100 dark:hover:bg-gray-800">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setSelectedCustomer(customer)}>
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleChatWithCustomer(customer.name)}>
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Start Chat
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        onClick={() => handleDeleteCustomer(customer.id)}
                        className="text-red-600 focus:text-red-600"
                      >
                        Delete Customer
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <Mail className="w-4 h-4" />
                    <span>{customer.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <Phone className="w-4 h-4" />
                    <span>{customer.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <MapPin className="w-4 h-4" />
                    <span>{customer.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <Calendar className="w-4 h-4" />
                    <span>Joined {customer.joinDate}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                  <div className="flex gap-4 text-sm">
                    <div>
                      <span className="text-gray-600 dark:text-gray-400">Total: </span>
                      <span className="text-gray-900 dark:text-white">{customer.totalTickets}</span>
                    </div>
                    <div>
                      <span className="text-gray-600 dark:text-gray-400">Open: </span>
                      <span className="text-gray-900 dark:text-white">{customer.openTickets}</span>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-500">Last contact: {customer.lastContact}</span>
                </div>

                {customer.notes && (
                  <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400 italic">{customer.notes}</p>
                  </div>
                )}
              </Card>
            ))}
          </div>

          {filteredCustomers.length === 0 && (
            <div className="text-center py-12">
              <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">No customers found</p>
            </div>
          )}
        </div>
      </div>

      {/* Customer Details Modal */}
      {selectedCustomer && (
        <Dialog open={!!selectedCustomer} onOpenChange={() => setSelectedCustomer(null)}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Customer Details</DialogTitle>
              <DialogDescription>
                View complete customer information and activity history
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 flex items-center justify-center text-white text-2xl shadow-md">
                  {selectedCustomer.avatar}
                </div>
                <div>
                  <h3 className="text-xl text-gray-900 dark:text-white">{selectedCustomer.name}</h3>
                  <Badge className={`mt-1 ${getStatusColor(selectedCustomer.status)}`}>
                    {selectedCustomer.status}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-800">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                  <p className="text-gray-900 dark:text-white mt-1">{selectedCustomer.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Phone</p>
                  <p className="text-gray-900 dark:text-white mt-1">{selectedCustomer.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Location</p>
                  <p className="text-gray-900 dark:text-white mt-1">{selectedCustomer.location}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Join Date</p>
                  <p className="text-gray-900 dark:text-white mt-1">{selectedCustomer.joinDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Tickets</p>
                  <p className="text-gray-900 dark:text-white mt-1">{selectedCustomer.totalTickets}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Open Tickets</p>
                  <p className="text-gray-900 dark:text-white mt-1">{selectedCustomer.openTickets}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Last Contact</p>
                  <p className="text-gray-900 dark:text-white mt-1">{selectedCustomer.lastContact}</p>
                </div>
              </div>

              {selectedCustomer.notes && (
                <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Notes</p>
                  <p className="text-gray-900 dark:text-white">{selectedCustomer.notes}</p>
                </div>
              )}

              <div className="flex gap-2 pt-4">
                <Button 
                  onClick={() => {
                    handleChatWithCustomer(selectedCustomer.name);
                    setSelectedCustomer(null);
                  }}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Start Chat
                </Button>
                <Button variant="outline" onClick={() => setSelectedCustomer(null)}>
                  Close
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
