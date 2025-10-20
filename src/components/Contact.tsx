import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react';
import { Header } from './Header';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { AgentProfile } from '../App';
import { toast } from 'sonner';

interface ContactProps {
  onLogout: () => void;
  onNavigate: (page: string) => void;
  agentProfile: AgentProfile;
}

export function Contact({ onLogout, onNavigate, agentProfile }: ContactProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Your message has been sent successfully! We\'ll get back to you soon.');
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      department: '',
      subject: '',
      message: '',
    });
  };
  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Support',
      value: 'support@agentdesktop.com',
      description: 'Response within 24 hours',
      color: 'bg-blue-500',
    },
    {
      icon: Phone,
      title: 'Phone Support',
      value: '+1 (800) 123-4567',
      description: 'Mon-Fri, 9AM-6PM EST',
      color: 'bg-green-500',
    },
    {
      icon: MessageSquare,
      title: 'Live Chat',
      value: 'Available Now',
      description: '24/7 instant support',
      color: 'bg-purple-500',
    },
    {
      icon: MapPin,
      title: 'Office Location',
      value: '123 Business St, NY 10001',
      description: 'Visit us in person',
      color: 'bg-orange-500',
    },
  ];

  const departments = [
    'Technical Support',
    'Billing & Accounts',
    'General Inquiry',
    'Feature Request',
    'Bug Report',
  ];

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-900 dark:to-black">
      <div className="flex-shrink-0 p-4 md:p-8 pb-0">
        <Header title="Contact Us" onLogout={onLogout} onNavigate={onNavigate} agentProfile={agentProfile} />
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 md:p-8 pt-4 md:pt-6">
        <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Contact Form */}
        <Card className="p-8 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
          <h2 className="text-gray-800 dark:text-gray-100 mb-2">Send us a message</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">We'll get back to you as soon as possible</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input 
                  id="firstName" 
                  placeholder="John" 
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  className="mt-2 border-gray-200" 
                  required
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input 
                  id="lastName" 
                  placeholder="Doe" 
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  className="mt-2 border-gray-200" 
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="john.doe@company.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="mt-2 border-gray-200 dark:border-gray-700 dark:bg-gray-700"
                required
              />
            </div>

            <div>
              <Label htmlFor="department">Department</Label>
              <Select 
                value={formData.department}
                onValueChange={(value) => setFormData({...formData, department: value})}
                required
              >
                <SelectTrigger className="mt-2 border-gray-200 dark:border-gray-700 dark:bg-gray-700">
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((dept) => (
                    <SelectItem key={dept} value={dept.toLowerCase().replace(/\s+/g, '-')}>
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                placeholder="How can we help you?"
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                className="mt-2 border-gray-200 dark:border-gray-700 dark:bg-gray-700"
                required
              />
            </div>

            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Please describe your inquiry in detail..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="mt-2 min-h-32 border-gray-200 dark:border-gray-700 dark:bg-gray-700"
                required
              />
            </div>

            <Button type="submit" className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white shadow-sm">
              <Send className="w-4 h-4 mr-2" />
              Send Message
            </Button>
          </form>
        </Card>

        {/* Contact Information */}
        <div className="space-y-6">
          {/* Contact Methods */}
          <div className="grid gap-4">
            {contactMethods.map((method) => (
              <Card key={method.title} className="p-6 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none hover:shadow-md dark:hover:shadow-lg dark:hover:shadow-purple-900/20 transition-shadow">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 ${method.color} rounded-xl flex items-center justify-center shadow-sm flex-shrink-0`}>
                    <method.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-gray-800 dark:text-gray-100 mb-1">{method.title}</h4>
                    <p className="text-gray-700 dark:text-gray-200 mb-1">{method.value}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{method.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Business Hours */}
          <Card className="p-6 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center shadow-sm">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-gray-800 dark:text-gray-100 mb-1">Business Hours</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Our team is available during these hours</p>
              </div>
            </div>
            <div className="space-y-2 pl-16">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Monday - Friday</span>
                <span className="text-gray-800 dark:text-gray-100">9:00 AM - 6:00 PM EST</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Saturday</span>
                <span className="text-gray-800 dark:text-gray-100">10:00 AM - 4:00 PM EST</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Sunday</span>
                <span className="text-gray-800 dark:text-gray-100">Closed</span>
              </div>
            </div>
          </Card>

          {/* Emergency Support */}
          <Card className="p-6 bg-gradient-to-r from-red-500 to-rose-500 border-0 text-white shadow-md">
            <h4 className="mb-2">Emergency Support</h4>
            <p className="text-sm text-red-50 mb-4">
              For critical issues requiring immediate attention, please call our emergency hotline
            </p>
            <div className="flex items-center gap-2 bg-white/20 rounded-lg p-3">
              <Phone className="w-5 h-5" />
              <span>+1 (800) 911-HELP</span>
            </div>
          </Card>
        </div>
      </div>
      </div>
    </div>
  );
}
