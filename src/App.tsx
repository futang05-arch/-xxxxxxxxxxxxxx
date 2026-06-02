/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { View, Member } from './types';
import { Home as HomeIcon, User, Sparkles } from 'lucide-react';
import Home from './views/Home';
import Mine from './views/Mine';
import TaskCalendar from './views/TaskCalendar';
import TeamFollowUp from './views/TeamFollowUp';
import MemberProfile from './views/MemberProfile';
import Intelligence from './views/Intelligence';
import UserTags from './views/UserTags';
import AIPractice from './views/AIPractice';
import AbilityImprovement from './views/AbilityImprovement';
import ActivityCenter from './views/ActivityCenter';

// CRM Views
import CRMHome from './views/CRM/CRMHome';
import CRMAddCustomer from './views/CRM/CRMAddCustomer';
import CRMCustomerDetail from './views/CRM/CRMCustomerDetail';
import CRMAIOpeningHelper from './views/CRM/CRMAIOpeningHelper';
import CRMTasks from './views/CRM/CRMTasks';
import CRMSources from './views/CRM/CRMSources';
import CRMList from './views/CRM/CRMList';
import CRMAIFollowupAdvice from './views/CRM/CRMAIFollowupAdvice';
import CRMTrustStageJudge from './views/CRM/CRMTrustStageJudge';
import CRMFollowupRecord from './views/CRM/CRMFollowupRecord';
import CRMNextFollowupReminder from './views/CRM/CRMNextFollowupReminder';
import CRMPunchIn from './views/CRM/CRMPunchIn';
import CRMReview from './views/CRM/CRMReview';
import CRMReferralManage from './views/CRM/CRMReferralManage';
import CRMResourceManage from './views/CRM/CRMResourceManage';
import CRMDataDashboard from './views/CRM/CRMDataDashboard';
import CRMAIPractice from './views/CRM/CRMAIPractice';
import SchoolResources from './views/CRM/SchoolResources';
import AgencyResources from './views/CRM/AgencyResources';
import CRMIntentFollowup from './views/CRM/CRMIntentFollowup';

// Team Views
import TeamManagementHome from './views/Team/TeamManagementHome';
import TeamMemberDetail from './views/Team/TeamMemberDetail';
import TeamTaskManagement from './views/Team/TeamTaskManagement';
import TeamAIAssistant from './views/Team/TeamAIAssistant';
import ExamPlan from './views/ExamPlan';
import DynamicsDetail from './views/DynamicsDetail';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [prevView, setPrevView] = useState<View | null>(null);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
  const [practiceData, setPracticeData] = useState<any>(null);
  const [aiAssistantProps, setAiAssistantProps] = useState<any>(null);
  const [navigationParams, setNavigationParams] = useState<any>(null);

  useEffect(() => {
    localStorage.removeItem('exam_plan_confirmed');
    sessionStorage.removeItem('exam_plan_monthly_todos');
  }, []);

  const navigateTo = (view: View, data?: any) => {
    setPrevView(currentView);
    setNavigationParams(data);
    if (view === 'profile' || view === 'intelligence' || view === 'smartAnalysis' || view === 'teamMemberDetail' || view === 'teamAIHelper' || view === 'smartReply') {
      if (data?.nickname) {
        setSelectedMember(data);
      } else {
        setSelectedMember(null);
      }
    }
    if (view === 'crmDetail' || view === 'crmFollowupAdvice' || view === 'crmRecord' || view === 'crmTrustJudge') {
      setSelectedCustomer(data);
    }
    if (view === 'aiPractice') {
      setPracticeData(data);
    }
    if (view === 'teamAIHelper') {
      setAiAssistantProps(data);
    }
    setCurrentView(view);
  };

  const goBack = () => {
    // Custom back logic for nested flows
    if (currentView === 'profile') {
      if (selectedMember && (selectedMember as any).backView) {
        setCurrentView((selectedMember as any).backView);
      } else {
        setCurrentView('team');
      }
      return;
    }

    const crmFlows: View[] = [
      'crmTasks', 'crmSources', 'crmList', 'crmAdd', 'crmDetail', 
      'crmOpening', 'crmFollowupAdvice', 'crmTrustJudge', 'crmRecord', 
      'crmReminders', 'crmPunch', 'crmReview', 'crmReferral', 
      'crmResource', 'crmDashboard', 'crmPractice', 'crmSchoolResources', 'crmAgencyResources'
    ];

    if (crmFlows.includes(currentView)) {
      if (currentView === 'crmFollowupAdvice' && selectedCustomer?.fromView) {
        setCurrentView(selectedCustomer.fromView);
      } else {
        setCurrentView('crmHome');
      }
    } else if (currentView === 'aiPractice') {
      setCurrentView('tags');
    } else if (currentView === 'teamMemberDetail' || currentView === 'teamTaskManage' || currentView === 'teamAIHelper') {
      setCurrentView('teamManageHome');
    } else if (prevView) {
      setCurrentView(prevView);
      setPrevView(null);
    } else {
      setCurrentView('home');
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F7] text-[#333333] font-sans overflow-x-hidden max-w-[460px] mx-auto shadow-xl relative pb-8">
      <AnimatePresence mode="wait">
        {/* Main Tabs */}
        {currentView === 'home' && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Home onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'mine' && (
          <motion.div key="mine" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Mine onNavigate={navigateTo} />
          </motion.div>
        )}

        {/* Calendar & Existing Views */}
        {currentView === 'calendar' && (
          <motion.div key="calendar" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <TaskCalendar onBack={goBack} />
          </motion.div>
        )}

        {currentView === 'team' && (
          <motion.div key="team" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <TeamFollowUp 
              onBack={goBack} 
              onSelectMember={(m) => navigateTo('profile', m)} 
              onSmartFollowUp={(m) => navigateTo('smartAnalysis', m)} 
              initialFilter={navigationParams?.initialFilter}
            />
          </motion.div>
        )}

        {currentView === 'profile' && selectedMember && (
          <motion.div key="profile" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <MemberProfile member={selectedMember} onBack={goBack} />
          </motion.div>
        )}

        {currentView === 'intelligence' && selectedMember && (
          <motion.div key="intelligence" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <Intelligence member={selectedMember} onBack={goBack} />
          </motion.div>
        )}

        {currentView === 'smartReply' && (
          <motion.div key="smartReply" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Intelligence member={selectedMember} onBack={goBack} hideBack={true} />
          </motion.div>
        )}

        {currentView === 'smartAnalysis' && (
          <motion.div key="smartAnalysis" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <Intelligence 
              member={selectedMember || undefined} 
              onBack={goBack} 
              isFromMemberCard={true}
              onNavigateToArchive={(m) => {
                const enriched = { ...m, backView: 'smartAnalysis' as const };
                navigateTo('profile', enriched);
              }}
            />
          </motion.div>
        )}

        {currentView === 'tags' && (
          <motion.div key="tags" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <UserTags onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'crmIntent' && (
          <motion.div key="crmIntent" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <CRMIntentFollowup onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'aiPractice' && practiceData && (
          <motion.div key="aiPractice" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }}>
            <AIPractice user={practiceData.user} stepName={practiceData.step.title} onBack={goBack} autoPrompt={practiceData.autoPrompt} otherProblems={practiceData.otherProblems} />
          </motion.div>
        )}

        {/* CRM Views */}
        {currentView === 'crmHome' && (
          <motion.div key="crmHome" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <CRMHome onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'crmTasks' && (
          <motion.div key="crmTasks" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <CRMTasks onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'crmSources' && (
          <motion.div key="crmSources" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <CRMSources onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'crmList' && (
          <motion.div key="crmList" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <CRMList onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'crmAdd' && (
          <motion.div key="crmAdd" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }}>
            <CRMAddCustomer onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'crmDetail' && selectedCustomer && (
          <motion.div key="crmDetail" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <CRMCustomerDetail customer={selectedCustomer} onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'crmOpening' && (
          <motion.div key="crmOpening" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }}>
            <CRMAIOpeningHelper onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'crmFollowupAdvice' && selectedCustomer && (
          <motion.div key="crmFollowupAdvice" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <CRMAIFollowupAdvice customer={selectedCustomer} onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'crmTrustJudge' && selectedCustomer && (
          <motion.div key="crmTrustJudge" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <CRMTrustStageJudge customer={selectedCustomer} onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'crmRecord' && selectedCustomer && (
          <motion.div key="crmRecord" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <CRMFollowupRecord customer={selectedCustomer} onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'crmReminders' && (
          <motion.div key="crmReminders" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <CRMNextFollowupReminder onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'crmPunch' && (
          <motion.div key="crmPunch" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }}>
            <CRMPunchIn onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'crmReview' && (
          <motion.div key="crmReview" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <CRMReview onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'crmReferral' && (
          <motion.div key="crmReferral" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <CRMReferralManage onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'crmResource' && (
          <motion.div key="crmResource" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <CRMResourceManage onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'crmDashboard' && (
          <motion.div key="crmDashboard" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <CRMDataDashboard onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'crmPractice' && (
          <motion.div key="crmPractice" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <CRMAIPractice onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'abilityImprovement' && (
          <motion.div key="abilityImprovement" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <AbilityImprovement onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'crmSchoolResources' && (
          <motion.div key="crmSchoolResources" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <SchoolResources onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'crmAgencyResources' && (
          <motion.div key="crmAgencyResources" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <AgencyResources onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {/* Team Views */}
        {currentView === 'teamManageHome' && (
          <motion.div key="teamManageHome" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <TeamManagementHome onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'teamMemberDetail' && selectedMember && (
          <motion.div key="teamMemberDetail" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <TeamMemberDetail member={selectedMember} onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'teamTaskManage' && (
          <motion.div key="teamTaskManage" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }}>
            <TeamTaskManagement onBack={goBack} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentView === 'teamAIHelper' && (
          <motion.div key="teamAIHelper" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
            <TeamAIAssistant onBack={goBack} initialType={aiAssistantProps?.type} selectedMember={aiAssistantProps?.member} />
          </motion.div>
        )}

        {currentView === 'examPlan' && (
          <motion.div key="examPlan" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <ExamPlan onBack={goBack} />
          </motion.div>
        )}

        {currentView === 'activityCenter' && (
          <motion.div key="activityCenter" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <ActivityCenter onBack={goBack} />
          </motion.div>
        )}

        {currentView === 'dynamicsDetail' && (
          <motion.div key="dynamicsDetail" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <DynamicsDetail onBack={goBack} initialTab={navigationParams?.initialTab} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Tabs Bar */}
      {(currentView === 'home' || currentView === 'smartReply' || currentView === 'mine') && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[460px] bg-white/95 backdrop-blur-md border-t border-gray-100 py-3 px-10 flex justify-around items-center z-50 shadow-lg rounded-t-3xl">
          <button
            onClick={() => setCurrentView('home')}
            className={`flex flex-col items-center space-y-1 transition-all select-none active:scale-95 border-none bg-transparent cursor-pointer outline-none ${currentView === 'home' ? 'text-blue-600 font-extrabold scale-105' : 'text-gray-400 font-bold hover:text-gray-600'}`}
          >
            <HomeIcon className="w-5.5 h-5.5 shrink-0" />
            <span className="text-[11px] tracking-wide font-sans">首页</span>
          </button>

          <button
            onClick={() => setCurrentView('smartReply')}
            className={`flex flex-col items-center space-y-1 transition-all select-none active:scale-95 border-none bg-transparent cursor-pointer outline-none ${currentView === 'smartReply' ? 'text-blue-600 font-extrabold scale-105' : 'text-gray-400 font-bold hover:text-gray-600'}`}
          >
            <Sparkles className="w-5.5 h-5.5 shrink-0" />
            <span className="text-[11px] tracking-wide font-sans">AI助手</span>
          </button>
          
          <button
            onClick={() => setCurrentView('mine')}
            className={`flex flex-col items-center space-y-1 transition-all select-none active:scale-95 border-none bg-transparent cursor-pointer outline-none ${currentView === 'mine' ? 'text-blue-600 font-extrabold scale-105' : 'text-gray-400 font-bold hover:text-gray-600'}`}
          >
            <User className="w-5.5 h-5.5 shrink-0" />
            <span className="text-[11px] tracking-wide font-sans">我的</span>
          </button>
        </div>
      )}
    </div>
  );
}
