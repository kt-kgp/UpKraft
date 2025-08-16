import React from 'react';
import {
  Home, Users, Book, Calendar, Edit, Music, Monitor, List, Gift, Settings, LogOut, Search, Bell, ChevronsRight, Menu,
} from 'lucide-react';

// Sidebar.js
const Sidebar = ({ isSidebarOpen, setIsSidebarOpen }) => (
  <div className={`fixed inset-y-0 left-0 bg-indigo-900 text-white p-4 flex flex-col justify-between transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-16'} hidden lg:flex`}>
    <div className="space-y-8">
      <div className="flex items-center space-x-2">
        <div className={`text-xl font-bold transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0'}`}>
          UPKRAFT
        </div>
        <button className="lg:hidden p-2 rounded-full hover:bg-white/10" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          <Menu className="w-6 h-6" />
        </button>
      </div>
      <nav>
        <ul className="space-y-2">
          {[
            { name: 'Home', icon: Home, active: true },
            { name: 'My Students', icon: Users, active: false },
            { name: 'My Courses', icon: Book, active: false },
            { name: 'Calendar', icon: Calendar, active: false },
            { name: 'Assignment', icon: Edit, active: false },
            { name: 'Music Library', icon: Music, active: false },
            { name: 'Practice Studio', icon: Monitor, active: false },
            { name: 'Payment Summary', icon: List, active: false },
            { name: 'Refer & Earn', icon: Gift, active: false },
            { name: 'Settings', icon: Settings, active: false },
          ].map((item) => (
            <li key={item.name}>
              <a
                href="#"
                className={`flex items-center space-x-3 p-2 rounded-lg ${
                  item.active ? 'bg-indigo-700' : 'hover:bg-indigo-800'
                } transition-colors duration-200`}
              >
                <item.icon className="w-5 h-5" />
                <span className={`transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 hidden'}`}>{item.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
    <div>
      <a href="#" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-indigo-800 transition-colors duration-200">
        <LogOut className="w-5 h-5" />
        <span className={`transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 hidden'}`}>Logout</span>
      </a>
    </div>
  </div>
);

// Header.js
const Header = ({ setIsSidebarOpen }) => (
  <header className="bg-white p-4 shadow-sm flex justify-between items-center z-10 sticky top-0 md:ml-64">
    <div className="flex items-center space-x-4 w-full md:w-auto">
      <button className="lg:hidden p-2 rounded-full text-gray-600 hover:bg-gray-100" onClick={() => setIsSidebarOpen(prev => !prev)}>
        <Menu className="w-6 h-6" />
      </button>
      <div className="relative flex-grow md:flex-grow-0">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search here"
          className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>
    </div>
    <div className="flex items-center space-x-4">
      <Bell className="w-6 h-6 text-gray-600 cursor-pointer" />
      <div className="flex items-center space-x-2">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-medium text-gray-800">Sherry Wolf</p>
          <p className="text-xs text-gray-500">Tutor</p>
        </div>
        <img
          src="https://placehold.co/40x40/94A3B8/FFFFFF?text=SW"
          alt="Profile"
          className="w-10 h-10 rounded-full"
        />
      </div>
    </div>
  </header>
);

// ProfileCard.js
const ProfileCard = ({ userData }) => (
  <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 col-span-1">
    <h2 className="text-xl font-semibold text-gray-800 mb-4">Profile</h2>
    <div className="flex items-center mb-6 space-x-4">
      <div className="relative">
        <img
          src="https://placehold.co/80x80/94A3B8/FFFFFF?text=SW"
          alt="Profile"
          className="w-20 h-20 rounded-full border-4 border-yellow-300"
        />
        <span className="absolute bottom-0 right-0 block w-4 h-4 rounded-full bg-green-500 ring-2 ring-white" />
      </div>
      <div className="flex flex-col">
        <p className="text-lg font-bold text-gray-800">{userData.name}</p>
        <p className="text-sm text-gray-500">{userData.role}</p>
      </div>
    </div>
    <div className="space-y-3">
      <div className="flex items-center space-x-2 text-sm text-gray-600">
        <Users className="w-5 h-5 text-gray-500" />
        <span>Students</span>
        <span className="font-semibold text-gray-800 ml-auto">{userData.students}</span>
      </div>
      <div className="flex items-center space-x-2 text-sm text-gray-600">
        <Book className="w-5 h-5 text-gray-500" />
        <span>Course</span>
        <span className="font-semibold text-gray-800 ml-auto">{userData.courses}</span>
      </div>
      <div className="flex items-center space-x-2 text-sm text-gray-600">
        <Gift className="w-5 h-5 text-gray-500" />
        <span>Reward</span>
        <span className="font-semibold text-gray-800 ml-auto">{userData.reward}</span>
      </div>
    </div>
  </div>
);

// StatsSection.js
const StatsSection = ({ statsData }) => (
  <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
    {statsData.map((stat, index) => (
      <div key={index} className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 flex flex-col items-center justify-center">
        <h3 className="text-sm font-semibold text-gray-500 text-center mb-2">{stat.label}</h3>
        <p className={`text-4xl font-bold mb-4 ${stat.color}`}>{stat.value}</p>
        <div className="flex items-center space-x-1 text-gray-400 text-xs">
          <ChevronsRight className="w-4 h-4 transform rotate-90" />
          <span>Last Month</span>
        </div>
      </div>
    ))}
  </div>
);

// UpcomingLessons.js
const UpcomingLessons = ({ lessons }) => (
  <div className="lg:col-span-2 xl:col-span-3 bg-white p-6 rounded-2xl shadow-md border border-gray-200">
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-xl font-semibold text-gray-800">Upcoming Lessons</h2>
      <a href="#" className="text-sm text-indigo-600 font-medium hover:underline">View All</a>
    </div>
    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-sm font-light">
        <thead className="border-b font-medium text-gray-500">
          <tr>
            <th scope="col" className="px-6 py-4">Date</th>
            <th scope="col" className="px-6 py-4">Time</th>
            <th scope="col" className="px-6 py-4">Course</th>
            <th scope="col" className="px-6 py-4">Student Name</th>
          </tr>
        </thead>
        <tbody>
          {lessons.map((lesson, index) => (
            <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
              <td className="whitespace-nowrap px-6 py-4 font-bold text-gray-800">{lesson.date}</td>
              <td className="whitespace-nowrap px-6 py-4 text-gray-600">{lesson.time}</td>
              <td className="whitespace-nowrap px-6 py-4 text-indigo-600">{lesson.course}</td>
              <td className="whitespace-nowrap px-6 py-4 text-gray-600">{lesson.student}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

// ScoreCircle.js
const ScoreCircle = ({ score, total, title }) => {
  const percentage = (score / total) * 100;
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const scoreColor = score >= 7 ? 'text-green-500' : 'text-red-500';
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full transform -rotate-90">
          <circle className="text-gray-200" strokeWidth="6" stroke="currentColor" fill="transparent" r={radius} cx="48" cy="48" />
          <circle
            className={scoreColor}
            strokeWidth="6"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx="48"
            cy="48"
          />
        </svg>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <span className={`font-bold text-lg ${scoreColor}`}>{score}</span>
          <span className="text-sm text-gray-400">/{total}</span>
        </div>
      </div>
      <div className="text-center mt-2 text-sm text-gray-600 font-medium">{title}</div>
    </div>
  );
};

// FeedbackCard.js
const FeedbackCard = () => (
  <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
    <h3 className="font-semibold text-lg text-gray-800 mb-4">Feedback Pending</h3>
    <div className="flex flex-col items-center">
      <div className="relative">
        <div className="relative w-32 h-32">
          <svg className="w-full h-full" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="8"
            ></circle>
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="#F87171"
              strokeWidth="8"
              strokeDasharray={`${(12 / 20) * (2 * Math.PI * 54)} ${2 * Math.PI * 54}`}
              transform="rotate(-90 60 60)"
            ></circle>
          </svg>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <p className="text-4xl font-bold text-red-500 text-center leading-none">12</p>
            <p className="text-xs text-gray-500 mt-1">Feedback Pending</p>
          </div>
        </div>
      </div>
      <button className="mt-6 w-full py-2 px-4 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors">
        Give Feedback
      </button>
    </div>
  </div>
);

// ReferAndEarnCard.js
const ReferAndEarnCard = () => (
  <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
    <div className="flex flex-col items-center text-center">
      <img
        src="https://placehold.co/150x150/FFFFFF/5B21B6/png?text=Refer+and+Earn"
        alt="Refer and Earn"
        className="w-full h-auto mb-4 rounded-lg"
      />
      <h3 className="font-bold text-gray-800 text-lg mb-2">Refer and Earn</h3>
      <p className="text-sm text-gray-500 mb-4">Invite friends and earn exclusive rewards for every successful referral.</p>
      <button className="w-full py-2 px-4 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors">
        Refer Now
      </button>
    </div>
  </div>
);

// App.js (Main Component)
export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
  const userData = {
    name: 'Sherry Wolf',
    role: 'Piano Tutor',
    students: 30,
    courses: 6,
    reward: 8,
    profileImageUrl: 'https://placehold.co/100x100/A3E635/000000?text=SW',
  };
  const statsData = [
    { label: 'Total Active Students', value: 30, color: 'text-indigo-600' },
    { label: 'Tutor CSAT Score', value: '80%', color: 'text-indigo-600' },
    { label: 'Assignment Completion Rate', value: '15%', color: 'text-indigo-600' },
  ];
  const upcomingLessons = [
    { date: '21 July', time: '2:00 - 3:00 PM', course: 'Introduction to Piano', student: 'Eurica Robel & Arnold Hayes' },
    { date: '22 July', time: '4:00 - 5:00 PM', course: 'Finger Warmups', student: 'Eurica Robel & Arnold Hayes' },
    { date: '23 July', time: '3:00 - 4:00 PM', course: 'Simple Chords', student: 'Eurica Robel & Arnold Hayes' },
    { date: '24 July', time: '5:00 - 6:00 PM', course: 'Rhythm Basics', student: 'Eurica Robel & Arnold Hayes' },
    { date: '25 July', time: '2:00 - 3:00 PM', course: 'Simple Melodies', student: 'Eurica Robel & Arnold Hayes' },
    { date: '26 July', time: '7:00 - 8:00 PM', course: 'Treble & Bass Clef', student: 'Eurica Robel & Arnold Hayes' },
    { date: '24 July', time: '5:00 - 6:00 PM', course: 'Rhythm Basics', student: 'Eurica Robel & Arnold Hayes' },
    { date: '22 July', time: '4:00 - 5:00 PM', course: 'Finger Warmups', student: 'Eurica Robel & Arnold Hayes' },
  ];

  return (
    <div className="flex min-h-screen font-sans bg-gray-50">
      <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
      <div className="flex-1 flex flex-col">
        <Header setIsSidebarOpen={setIsSidebarOpen} />
        <main className="md:ml-64 p-4 lg:p-8 space-y-8 bg-gray-50 min-h-screen">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <ProfileCard userData={userData} />
            <StatsSection statsData={statsData} />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <UpcomingLessons lessons={upcomingLessons} />
            <div className="flex flex-col space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
                <div className="space-y-6">
                  <ScoreCircle score={7.6} total={10} title="Overall Course Performance" />
                  <div className="w-1/2 h-px bg-gray-200 mx-auto" />
                  <ScoreCircle score={6.6} total={10} title="Overall Student Performance" />
                </div>
              </div>
              <FeedbackCard />
              <ReferAndEarnCard />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
