'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [mode, setMode] = useState<'landing' | 'signup' | 'swipe' | 'matches'>('landing');
  const [currentProfile, setCurrentProfile] = useState(0);
  const [matches, setMatches] = useState<any[]>([]);
  const [swipedRight, setSwipedRight] = useState<string[]>([]);
  
  // Mock profiles for demo
  const profiles = [
    { id: '1', name: 'Sarah Chen', title: 'Senior Developer', skill: 'Building scalable systems', city: 'West Palm Beach' },
    { id: '2', name: 'Mike Rodriguez', title: 'Product Designer', skill: 'Creating delightful UX', city: 'Miami' },
    { id: '3', name: 'Emily Watson', title: 'Growth Marketer', skill: 'Scaling from 0 to 1M users', city: 'Fort Lauderdale' },
    { id: '4', name: 'James Kim', title: 'Startup Founder', skill: 'Raising capital', city: 'Boca Raton' },
    { id: '5', name: 'Lisa Thompson', title: 'Data Scientist', skill: 'ML model deployment', city: 'West Palm Beach' },
  ];

  const handleSwipe = (direction: 'left' | 'right') => {
    if (direction === 'right') {
      const profile = profiles[currentProfile];
      setSwipedRight([...swipedRight, profile.id]);
      
      // Simulate mutual match (50% chance for demo)
      if (Math.random() > 0.5) {
        setMatches([...matches, profile]);
        alert(`You matched with ${profile.name}! 🎉`);
      }
    }
    
    // Move to next profile
    if (currentProfile < profiles.length - 1) {
      setCurrentProfile(currentProfile + 1);
    } else {
      alert('No more profiles! Check your matches.');
      setMode('matches');
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setMode('swipe');
  };

  if (mode === 'landing') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center max-w-4xl px-4">
          <h1 className="text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            RealConnect
          </h1>
          <p className="text-2xl text-gray-700 mb-8">
            Professional networking for people who hate professional networking.
          </p>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            No posts. No content. No performance. No algorithms. No BS.<br />
            Just swipe right on professionals you actually want to connect with.
          </p>
          
          <div className="space-y-6 mb-12">
            <div className="flex justify-center gap-8">
              <div className="text-left">
                <h3 className="font-semibold text-gray-800">LinkedIn</h3>
                <ul className="text-gray-600 space-y-2">
                  <li>❌ 500-word humble brags</li>
                  <li>❌ Fake CEO crying posts</li>
                  <li>❌ "Agree? Thoughts?"</li>
                  <li>❌ Engagement farming</li>
                  <li>❌ 50+ features you never use</li>
                </ul>
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-800">RealConnect</h3>
                <ul className="text-gray-600 space-y-2">
                  <li>✅ Your name and what you do</li>
                  <li>✅ Swipe to connect</li>
                  <li>✅ Message when you match</li>
                  <li>✅ That's literally it</li>
                  <li>✅ Professional Tinder</li>
                </ul>
              </div>
            </div>
          </div>

          <button
            onClick={() => setMode('signup')}
            className="bg-black text-white px-12 py-6 rounded-full text-xl font-semibold hover:bg-gray-800 transform hover:scale-105 transition-all"
          >
            Start Connecting (No BS)
          </button>
          
          <p className="mt-8 text-sm text-gray-500">
            Built in Florida. Because Silicon Valley overthinks everything.
          </p>
        </div>
      </div>
    );
  }

  if (mode === 'signup') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full">
          <h2 className="text-3xl font-bold mb-6">30-Second Signup</h2>
          <p className="text-gray-600 mb-6">
            We hate long forms as much as you hate LinkedIn posts.
          </p>
          
          <form onSubmit={handleSignup} className="space-y-4">
            <input
              type="text"
              placeholder="Your name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
            <input
              type="text"
              placeholder="What you do (e.g., Senior Developer)"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
            <input
              type="text"
              placeholder="Your superpower (one thing you're great at)"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
            <input
              type="text"
              placeholder="City"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
            
            <button
              type="submit"
              className="w-full bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition"
            >
              Start Swiping
            </button>
          </form>
          
          <p className="mt-4 text-center text-sm text-gray-500">
            No email verification. No 10-step onboarding. Just start.
          </p>
        </div>
      </div>
    );
  }

  if (mode === 'swipe') {
    const profile = profiles[currentProfile];
    
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-md w-full">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold">Find Your People</h2>
            <p className="text-gray-600">Swipe right to connect, left to pass</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
            <h3 className="text-2xl font-bold mb-2">{profile.name}</h3>
            <p className="text-lg text-gray-700 mb-4">{profile.title}</p>
            <div className="bg-blue-50 rounded-lg p-4 mb-4">
              <p className="text-sm text-gray-600 mb-1">Superpower:</p>
              <p className="font-semibold text-gray-800">{profile.skill}</p>
            </div>
            <p className="text-gray-600">📍 {profile.city}</p>
          </div>
          
          <div className="flex justify-center gap-8">
            <button
              onClick={() => handleSwipe('left')}
              className="bg-gray-200 p-6 rounded-full hover:bg-gray-300 transition transform hover:scale-110"
              aria-label="Pass"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <button
              onClick={() => handleSwipe('right')}
              className="bg-green-500 text-white p-6 rounded-full hover:bg-green-600 transition transform hover:scale-110"
              aria-label="Connect"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>
          
          <div className="flex justify-center gap-4 mt-6">
            <button
              onClick={() => setMode('matches')}
              className="text-blue-600 hover:underline"
            >
              View Matches ({matches.length})
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'matches') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8 pt-8">
            <h2 className="text-3xl font-bold mb-2">Your Matches</h2>
            <p className="text-gray-600">People who want to connect with you too</p>
          </div>
          
          {matches.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center">
              <p className="text-gray-600">No matches yet. Keep swiping!</p>
              <button
                onClick={() => setMode('swipe')}
                className="mt-4 text-blue-600 hover:underline"
              >
                Back to swiping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {matches.map((match) => (
                <div key={match.id} className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-lg">{match.name}</h3>
                      <p className="text-gray-600">{match.title}</p>
                      <p className="text-sm text-gray-500">{match.skill}</p>
                    </div>
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                      Message
                    </button>
                  </div>
                </div>
              ))}
              
              <div className="text-center mt-6">
                <button
                  onClick={() => setMode('swipe')}
                  className="text-blue-600 hover:underline"
                >
                  Keep swiping
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
}