import { useState } from 'react';
import { Search, BookOpen, FileText, Video, Link as LinkIcon, Star, Clock, TrendingUp } from 'lucide-react';
import { Header } from './Header';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { AgentProfile } from '../App';
import { toast } from 'sonner';

interface KnowledgeBaseProps {
  onLogout: () => void;
  onNavigate: (page: string) => void;
  agentProfile: AgentProfile;
}

export function KnowledgeBase({ onLogout, onNavigate, agentProfile }: KnowledgeBaseProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { name: 'Account Management', count: 45, icon: FileText, color: 'bg-blue-500' },
    { name: 'Technical Support', count: 62, icon: BookOpen, color: 'bg-purple-500' },
    { name: 'Billing & Payments', count: 38, icon: FileText, color: 'bg-green-500' },
    { name: 'Product Features', count: 54, icon: Video, color: 'bg-orange-500' },
  ];

  const recentArticles = [
    {
      id: 1,
      title: 'How to Reset Customer Password',
      category: 'Account Management',
      views: 1250,
      lastUpdated: '2 days ago',
      rating: 4.8,
    },
    {
      id: 2,
      title: 'Troubleshooting Login Issues',
      category: 'Technical Support',
      views: 890,
      lastUpdated: '1 week ago',
      rating: 4.6,
    },
    {
      id: 3,
      title: 'Processing Refund Requests',
      category: 'Billing & Payments',
      views: 2100,
      lastUpdated: '3 days ago',
      rating: 4.9,
    },
    {
      id: 4,
      title: 'Understanding Premium Features',
      category: 'Product Features',
      views: 1560,
      lastUpdated: '5 days ago',
      rating: 4.7,
    },
  ];

  const popularArticles = [
    {
      id: 1,
      title: 'Complete Account Setup Guide',
      views: 5240,
      category: 'Account Management',
    },
    {
      id: 2,
      title: 'API Integration Best Practices',
      views: 4180,
      category: 'Technical Support',
    },
    {
      id: 3,
      title: 'Payment Gateway Configuration',
      views: 3920,
      category: 'Billing & Payments',
    },
  ];

  const quickLinks = [
    'Password Reset Procedure',
    'Escalation Process',
    'SLA Guidelines',
    'Common Error Codes',
    'Customer Communication Templates',
  ];

  const handleArticleClick = (title: string) => {
    toast.info(`Opening article: ${title}`);
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-950 dark:to-gray-900">
      <div className="flex-shrink-0 p-4 md:p-8 pb-0">
        <Header title="Knowledge Base" onLogout={onLogout} onNavigate={onNavigate} agentProfile={agentProfile} />
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 md:p-8 pt-4 md:pt-6">
        {/* Search Bar */}
        <div className="mb-6 md:mb-8">
          <div className="relative max-w-2xl">
            <Search className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400 dark:text-gray-500" />
            <Input
              placeholder="Search articles, guides, and resources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 md:pl-12 h-11 md:h-12 bg-white dark:bg-gray-900 shadow-sm border-gray-200 dark:border-gray-700 text-sm md:text-base"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="mb-6 md:mb-8">
          <h2 className="mb-3 md:mb-4 text-gray-800 dark:text-gray-200 text-base md:text-lg">Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {categories.map((category) => (
              <Card
                key={category.name}
                className="p-4 md:p-6 cursor-pointer hover:shadow-lg transition-all bg-white dark:bg-gray-900 border-0 shadow-sm"
              >
                <div className={`w-10 h-10 md:w-12 md:h-12 ${category.color} rounded-xl flex items-center justify-center mb-3 md:mb-4 shadow-sm`}>
                  <category.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <h3 className="text-gray-800 dark:text-gray-200 mb-1 text-sm md:text-base">{category.name}</h3>
                <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400">{category.count} articles</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="recent" className="mb-6 md:mb-8">
          <TabsList className="mb-3 md:mb-4 w-full grid grid-cols-3 h-auto">
            <TabsTrigger value="recent" className="text-xs md:text-sm py-2">Recent Articles</TabsTrigger>
            <TabsTrigger value="popular" className="text-xs md:text-sm py-2">Most Popular</TabsTrigger>
            <TabsTrigger value="quick" className="text-xs md:text-sm py-2">Quick Links</TabsTrigger>
          </TabsList>

          <TabsContent value="recent">
            <div className="grid gap-3">
              {recentArticles.map((article) => (
                <Card
                  key={article.id}
                  onClick={() => handleArticleClick(article.title)}
                  className="p-4 md:p-6 cursor-pointer hover:shadow-md transition-all bg-white dark:bg-gray-900 border-0 shadow-sm"
                >
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start gap-2 md:gap-3 mb-2">
                        <FileText className="w-4 h-4 md:w-5 md:h-5 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
                        <h3 className="text-gray-800 dark:text-gray-200 text-sm md:text-base">{article.title}</h3>
                      </div>
                      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 text-xs md:text-sm text-gray-600 dark:text-gray-400 ml-6 md:ml-8">
                        <Badge variant="secondary" className="bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border-0 w-fit">
                          {article.category}
                        </Badge>
                        <div className="flex items-center gap-3 md:gap-4">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3 md:w-4 md:h-4" />
                            <span className="text-xs">{article.lastUpdated}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <TrendingUp className="w-3 h-3 md:w-4 md:h-4" />
                            <span className="text-xs">{article.views} views</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-amber-500 flex-shrink-0">
                      <Star className="w-3 h-3 md:w-4 md:h-4 fill-current" />
                      <span className="text-xs md:text-sm text-gray-700 dark:text-gray-300">{article.rating}</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="popular">
            <div className="grid gap-3">
              {popularArticles.map((article, index) => (
                <Card
                  key={article.id}
                  className="p-4 md:p-6 cursor-pointer hover:shadow-md transition-all bg-white dark:bg-gray-900 border-0 shadow-sm"
                >
                  <div className="flex items-start md:items-center gap-3 md:gap-4">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center text-white shadow-sm flex-shrink-0 text-sm md:text-base">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-gray-800 dark:text-gray-200 mb-1 text-sm md:text-base">{article.title}</h3>
                      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 text-xs md:text-sm text-gray-600 dark:text-gray-400">
                        <Badge variant="secondary" className="bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border-0 w-fit">
                          {article.category}
                        </Badge>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="w-3 h-3 md:w-4 md:h-4" />
                          <span className="text-xs">{article.views} views</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="quick">
            <Card className="p-4 md:p-6 bg-white dark:bg-gray-900 border-0 shadow-sm">
              <div className="grid gap-2">
                {quickLinks.map((link) => (
                  <div
                    key={link}
                    className="flex items-center gap-2 md:gap-3 p-2 md:p-3 rounded-xl hover:bg-gradient-to-r hover:from-purple-50 hover:to-indigo-50 dark:hover:from-purple-900/30 dark:hover:to-indigo-900/30 cursor-pointer transition-all"
                  >
                    <LinkIcon className="w-4 h-4 md:w-5 md:h-5 text-purple-600 dark:text-purple-400 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300 text-sm md:text-base">{link}</span>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Video Tutorials Section */}
        <div>
          <h2 className="mb-3 md:mb-4 text-gray-800 dark:text-gray-200 text-base md:text-lg">Video Tutorials</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="overflow-hidden cursor-pointer hover:shadow-lg transition-all bg-white dark:bg-gray-900 border-0 shadow-sm">
                <div className="bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-purple-900/30 dark:to-indigo-900/30 h-32 md:h-40 flex items-center justify-center">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-md">
                    <Video className="w-6 h-6 md:w-8 md:h-8 text-purple-600 dark:text-purple-400" />
                  </div>
                </div>
                <div className="p-3 md:p-4">
                  <h4 className="text-gray-800 dark:text-gray-200 mb-1 text-sm md:text-base">Tutorial {i}: Customer Service Excellence</h4>
                  <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">Duration: 5:30</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
