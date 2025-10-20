import { Search, BookOpen, Video, MessageCircle, FileText, ExternalLink } from 'lucide-react';
import { Header } from './Header';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { AgentProfile } from '../App';
import { toast } from 'sonner';

interface HelpProps {
  onLogout: () => void;
  onNavigate: (page: string) => void;
  agentProfile: AgentProfile;
}

export function Help({ onLogout, onNavigate, agentProfile }: HelpProps) {
  const faqs = [
    {
      question: 'How do I change my status?',
      answer: 'You can change your status using the status buttons in the left sidebar. Click on Available, Busy, Break, Crak, or Offline to update your current status.',
    },
    {
      question: 'How do I transfer a call?',
      answer: 'During an active call, click the "Transfer" button on the dashboard. You can then select the agent or department to transfer the call to.',
    },
    {
      question: 'Where can I find customer history?',
      answer: 'Customer history is available in the chat panel. Click on any conversation to view the full interaction history with that customer.',
    },
    {
      question: 'How do I access the knowledge base?',
      answer: 'Click on "Knowledge Base" in the left sidebar. You can search for articles, browse by category, or access quick links to common topics.',
    },
    {
      question: 'What should I do if I encounter a technical issue?',
      answer: 'If you experience technical issues, first try refreshing the page. If the problem persists, contact the IT support team through the Contact Us page.',
    },
    {
      question: 'How do I update my profile information?',
      answer: 'Go to Settings > Profile tab to update your personal information, contact details, and preferences.',
    },
  ];

  const quickHelp = [
    { title: 'Getting Started Guide', icon: BookOpen, color: 'bg-blue-500' },
    { title: 'Video Tutorials', icon: Video, color: 'bg-purple-500' },
    { title: 'Chat with Support', icon: MessageCircle, color: 'bg-green-500' },
    { title: 'Documentation', icon: FileText, color: 'bg-orange-500' },
  ];

  const resources = [
    { title: 'Agent Handbook', link: '#', category: 'Documentation' },
    { title: 'Best Practices Guide', link: '#', category: 'Training' },
    { title: 'Keyboard Shortcuts', link: '#', category: 'Tips' },
    { title: 'API Documentation', link: '#', category: 'Technical' },
    { title: 'Troubleshooting Guide', link: '#', category: 'Support' },
    { title: 'Release Notes', link: '#', category: 'Updates' },
  ];

  const handleQuickHelp = (title: string) => {
    toast.info(`Opening: ${title}`);
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-900 dark:to-black">
      <div className="flex-shrink-0 p-4 md:p-8 pb-0">
        <Header title="Help & Support" onLogout={onLogout} onNavigate={onNavigate} agentProfile={agentProfile} />
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 md:p-8 pt-4 md:pt-6">
        {/* Search */}
      <div className="mb-6 sm:mb-8">
        <div className="relative max-w-2xl">
          <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
          <Input
            placeholder="Search for help articles, guides, and tutorials..."
            className="pl-10 sm:pl-12 h-11 sm:h-12 bg-white dark:bg-gray-800 shadow-sm dark:shadow-none border-gray-200 dark:border-gray-700 text-sm sm:text-base"
          />
        </div>
      </div>

      {/* Quick Help Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        {quickHelp.map((item) => (
          <Card 
            key={item.title} 
            onClick={() => handleQuickHelp(item.title)}
            className="p-4 sm:p-6 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none hover:shadow-md dark:hover:shadow-lg dark:hover:shadow-purple-900/20 transition-all cursor-pointer"
          >
            <div className={`w-10 h-10 sm:w-12 sm:h-12 ${item.color} rounded-xl flex items-center justify-center mb-3 sm:mb-4 shadow-sm`}>
              <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <h4 className="text-sm sm:text-base text-gray-800 dark:text-gray-100 leading-tight">{item.title}</h4>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="faq" className="mb-6 sm:mb-8">
        <TabsList className="mb-4 sm:mb-6 w-full grid grid-cols-3 h-auto">
          <TabsTrigger value="faq" className="text-xs sm:text-sm py-2 sm:py-2.5">
            <span className="hidden sm:inline">Frequently Asked Questions</span>
            <span className="sm:hidden">FAQ</span>
          </TabsTrigger>
          <TabsTrigger value="resources" className="text-xs sm:text-sm py-2 sm:py-2.5">Resources</TabsTrigger>
          <TabsTrigger value="videos" className="text-xs sm:text-sm py-2 sm:py-2.5">
            <span className="hidden sm:inline">Video Tutorials</span>
            <span className="sm:hidden">Videos</span>
          </TabsTrigger>
        </TabsList>

        {/* FAQs */}
        <TabsContent value="faq">
          <Card className="p-4 sm:p-6 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left text-sm sm:text-base text-gray-800 dark:text-gray-100">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-gray-600 dark:text-gray-400">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>
        </TabsContent>

        {/* Resources */}
        <TabsContent value="resources">
          <div className="grid gap-2 sm:gap-3">
            {resources.map((resource, index) => (
              <Card key={index} className="p-4 sm:p-5 bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none hover:shadow-md dark:hover:shadow-lg dark:hover:shadow-purple-900/20 transition-all cursor-pointer">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                    <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm sm:text-base text-gray-800 dark:text-gray-100 truncate">{resource.title}</h4>
                      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{resource.category}</p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Video Tutorials */}
        <TabsContent value="videos">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="overflow-hidden cursor-pointer hover:shadow-lg dark:hover:shadow-purple-900/20 transition-all bg-white dark:bg-gray-800 border-0 shadow-sm dark:shadow-none">
                <div className="bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-purple-900/30 dark:to-indigo-900/30 h-32 sm:h-40 flex items-center justify-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white dark:bg-gray-700 rounded-full flex items-center justify-center shadow-md">
                    <Video className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600" />
                  </div>
                </div>
                <div className="p-3 sm:p-4">
                  <h4 className="text-sm sm:text-base text-gray-800 dark:text-gray-100 mb-1">Tutorial {i}: Agent Desktop Basics</h4>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Duration: 5:30</p>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Contact Support */}
      <Card className="p-4 sm:p-6 bg-gradient-to-r from-purple-500 to-indigo-600 border-0 text-white shadow-md">
        <div className="flex flex-col sm:flex-row items-center sm:items-center justify-between gap-4 sm:gap-0">
          <div className="text-center sm:text-left">
            <h3 className="mb-1 sm:mb-2">Still need help?</h3>
            <p className="text-sm sm:text-base text-purple-100">Our support team is here to assist you 24/7</p>
          </div>
          <button
            onClick={() => onNavigate('contact')}
            className="px-5 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-base bg-white text-purple-600 rounded-lg hover:bg-purple-50 transition-colors whitespace-nowrap"
          >
            Contact Support
          </button>
        </div>
      </Card>
      </div>
    </div>
  );
}
