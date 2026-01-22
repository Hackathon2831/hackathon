import React, { useState } from 'react';
import Navbar from './components/Navbar';
import MentorCard from './components/MentorCard';
import AICareerCoach from './components/AICareerCoach';
import ResumeReview from './components/ResumeReview';
import LiveInterview from './components/LiveInterview';
import { MOCK_MENTORS, MOCK_JOBS } from './constants';
import { AppRoute, Mentor } from './types';
import { ArrowRight, Star, TrendingUp, Calendar } from 'lucide-react';

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.HOME);

  const renderContent = () => {
    switch (currentRoute) {
      case AppRoute.HOME:
        return <Home onNavigate={setCurrentRoute} />;
      case AppRoute.MENTORS:
        return <MentorsPage />;
      case AppRoute.AI_COACH:
        return (
          <div className="max-w-4xl mx-auto py-8 px-4">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Career Coach</h1>
            <p className="text-gray-600 mb-8">Chat with our advanced AI to explore career paths and get instant advice.</p>
            <AICareerCoach />
          </div>
        );
      case AppRoute.RESUME_REVIEW:
        return (
           <div className="max-w-6xl mx-auto py-8 px-4 h-[calc(100vh-100px)]">
             <div className="mb-8">
               <h1 className="text-3xl font-bold text-gray-900 mb-2">Smart Resume Analyzer</h1>
               <p className="text-gray-600">Get deep insights and improvements for your resume using Gemini Pro.</p>
             </div>
             <ResumeReview />
           </div>
        );
      case AppRoute.LIVE_INTERVIEW:
        return (
            <div className="max-w-4xl mx-auto py-8 px-4">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-gray-900 mb-3">Live Interview Simulation</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">Practice behavioral questions in real-time. The AI will listen to your answers and conduct a mock interview session.</p>
                </div>
                <LiveInterview />
            </div>
        )
      default:
        return <Home onNavigate={setCurrentRoute} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar currentRoute={currentRoute} onNavigate={setCurrentRoute} />
      <main>
        {renderContent()}
      </main>
    </div>
  );
};

// Sub-components for pages to keep file count low while maintaining structure

const Home: React.FC<{ onNavigate: (route: AppRoute) => void }> = ({ onNavigate }) => {
  return (
    <div className="space-y-12 pb-12">
      {/* Hero */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 flex flex-col lg:flex-row items-center gap-12">
           <div className="lg:w-1/2 space-y-6">
              <span className="inline-block px-4 py-2 bg-primary-50 text-primary-700 rounded-full font-medium text-sm">
                Next-Gen Mentorship
              </span>
              <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
                Bridge the gap between <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">Education</span> and <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">Career</span>.
              </h1>
              <p className="text-xl text-gray-500 leading-relaxed">
                Connect with alumni mentors, simulate interviews with AI, and get instant resume feedback. Your career journey starts here.
              </p>
              <div className="flex gap-4 pt-4">
                 <button onClick={() => onNavigate(AppRoute.MENTORS)} className="px-8 py-4 bg-primary-600 text-white rounded-xl font-bold shadow-lg hover:bg-primary-700 transition-all hover:scale-105">
                    Find a Mentor
                 </button>
                 <button onClick={() => onNavigate(AppRoute.LIVE_INTERVIEW)} className="px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-xl font-bold hover:bg-gray-50 transition-all">
                    Practice Interview
                 </button>
              </div>
           </div>
           <div className="lg:w-1/2 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-200 to-secondary-200 rounded-2xl transform rotate-3 scale-105 opacity-50 blur-lg"></div>
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Students collaborating" 
                className="relative rounded-2xl shadow-2xl border-4 border-white"
              />
           </div>
        </div>
      </div>

      {/* Stats / Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-primary-200 transition-colors">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-6">
                 <Star className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">World-Class Mentors</h3>
              <p className="text-gray-500">Access alumni from top companies like Google, Spotify, and more.</p>
           </div>
           <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-purple-200 transition-colors">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mb-6">
                 <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">AI-Powered Growth</h3>
              <p className="text-gray-500">Utilize Gemini 3 to analyze your resume and simulate job interviews.</p>
           </div>
           <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-green-200 transition-colors">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 mb-6">
                 <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">Career Opportunities</h3>
              <p className="text-gray-500">Discover internships and entry-level roles tailored to your major.</p>
           </div>
        </div>
      </div>

      {/* Featured Jobs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Featured Opportunities</h2>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-100">
          {MOCK_JOBS.map((job) => (
             <div key={job.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div>
                   <h4 className="font-bold text-lg text-gray-900">{job.title}</h4>
                   <p className="text-gray-500 text-sm">{job.company} • {job.location}</p>
                </div>
                <div className="flex items-center gap-4">
                   <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">{job.type}</span>
                   <button className="text-primary-600 hover:text-primary-800 font-medium text-sm flex items-center">
                     Details <ArrowRight className="w-4 h-4 ml-1" />
                   </button>
                </div>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const MentorsPage: React.FC = () => {
  const handleConnect = (mentor: Mentor) => {
    alert(`Connection request sent to ${mentor.name}!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Your Mentor</h1>
        <p className="text-gray-600">Connect with experienced professionals who walked your path.</p>
      </div>
      
      {/* Search/Filter placeholder */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
         <input type="text" placeholder="Search by role, company, or major..." className="flex-1 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-100 focus:border-primary-400 outline-none" />
         <select className="p-3 border border-gray-200 rounded-xl bg-white text-gray-600 outline-none focus:border-primary-400">
            <option>All Industries</option>
            <option>Technology</option>
            <option>Business</option>
            <option>Arts</option>
         </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MOCK_MENTORS.map(mentor => (
          <MentorCard key={mentor.id} mentor={mentor} onConnect={handleConnect} />
        ))}
      </div>
    </div>
  );
};

export default App;