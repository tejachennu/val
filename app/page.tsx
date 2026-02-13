'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Heart, Sparkles } from 'lucide-react'

const questions = [
  {
    question: 'Pilla, do you know how much you mean to me?',
    options: ['A lot 💕', 'Everything 😍'],
    funny: 'My love for you = infinity × infinity ∞'
  },
  {
    question: 'Who makes Teja\'s heart skip a beat?',
    options: ['Me, Jashu 😌', 'Obviously your Pilla 😏'],
    funny: '(It\'s definitely you, but I love your confidence!)'
  },
  {
    question: 'Are you my favorite person in the whole world?',
    options: ['Yes, always ❤️', 'Forever and ever 💕'],
    funny: 'There\'s literally no "No" option. You already won my heart.'
  },
  {
    question: 'Will you be mine forever, Pilla?',
    options: ['Yes, Teja 💖', 'Always yours 🥰'],
    funny: 'You and me, that\'s all I need in this world.'
  },
  {
    question: 'Are you ready to see how much I love you?',
    options: ['YES! Show me 😍', 'I\'m ready, Teja 💖'],
    funny: 'This is it, Pilla. The moment you\'ve been waiting for...'
  },
]

export default function LoveLetterJourney() {
  const [currentPage, setCurrentPage] = useState<'welcome' | 'question' | 'proposal' | 'letter'>('welcome')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answered, setAnswered] = useState(0)
  const [showFunnyPopup, setShowFunnyPopup] = useState(false)
  const [funnyMessage, setFunnyMessage] = useState('')
  const [heartExplode, setHeartExplode] = useState(false)
  const [letterVisible, setLetterVisible] = useState(false)

  // Proposal question states
  const [yesButtonScale, setYesButtonScale] = useState(1)
  const [noAttempts, setNoAttempts] = useState(0)

  // Gift button states
  const [giftClicks, setGiftClicks] = useState(0)
  const [showGiftPopup, setShowGiftPopup] = useState(false)
  const [giftMessage, setGiftMessage] = useState('')
  const [showGiftButton, setShowGiftButton] = useState(false)

  // Timer for gift button appearance
  useEffect(() => {
    if (currentPage === 'letter') {
      const timer = setTimeout(() => {
        setShowGiftButton(true)
      }, 120000) // 2 minutes delay

      return () => clearTimeout(timer)
    } else {
      setShowGiftButton(false)
    }
  }, [currentPage])

  // Load state from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('loveLetterState')
    if (saved) {
      const state = JSON.parse(saved)
      setAnswered(state.answered)
      setCurrentQuestion(state.currentQuestion)
      setCurrentPage(state.currentPage)
    }
  }, [])

  // Save state to localStorage
  useEffect(() => {
    localStorage.setItem('loveLetterState', JSON.stringify({
      answered,
      currentQuestion,
      currentPage,
    }))
  }, [answered, currentQuestion, currentPage])

  // Trigger letter animation when letter page loads
  useEffect(() => {
    if (currentPage === 'letter') {
      setTimeout(() => setLetterVisible(true), 300)
    }
  }, [currentPage])

  const handleStartJourney = () => {
    setCurrentPage('question')
  }

  const handleAnswer = () => {
    const newAnswered = answered + 1
    setAnswered(newAnswered)

    // Show funny reactions occasionally
    const funnyReactions = [
      '🥺 You\'re killing me with cuteness here!',
      '😭 I\'m not crying, YOU\'RE crying!',
      '💕 This is the best answer ever.',
      '✨ Okay, officially obsessed with you.',
      '🔥 Can you BE any more perfect?!',
      '💯 My heart just did a backflip.',
      '😍 I\'m so in love with you I can\'t even...'
    ]

    if (Math.random() > 0.6) {
      setFunnyMessage(funnyReactions[Math.floor(Math.random() * funnyReactions.length)])
      setShowFunnyPopup(true)
      setTimeout(() => setShowFunnyPopup(false), 2000)
    }

    setTimeout(() => {
      if (newAnswered === 5) {
        setCurrentPage('proposal')
      } else {
        setCurrentQuestion(currentQuestion + 1)
      }
    }, 300)
  }

  const handleNoButtonClick = () => {
    const newAttempts = noAttempts + 1
    setNoAttempts(newAttempts)

    // Increase Yes button size with each No click
    setYesButtonScale(1 + (newAttempts * 0.2))
  }

  const handleProposalYes = () => {
    setCurrentPage('letter')
  }

  const handleGiftClick = () => {
    const newClicks = giftClicks + 1
    setGiftClicks(newClicks)
    setShowGiftPopup(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-purple-100 overflow-hidden relative">
      {/* Floating hearts background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => {
          const emojis = ['❤️', '💕', '💖', '✨', '🌹'];
          return (
            <div
              key={i}
              className="absolute text-2xl sm:text-3xl md:text-4xl opacity-10"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${4 + Math.random() * 3}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            >
              {emojis[Math.floor(Math.random() * emojis.length)]}
            </div>
          );
        })}
      </div>

      {/* Welcome Page */}
      {currentPage === 'welcome' && (
        <div className="min-h-screen flex items-center justify-center p-4 sm:p-6">
          <Card className="w-full max-w-md p-6 sm:p-10 bg-white/95 backdrop-blur-lg border-2 border-pink-300 shadow-2xl rounded-3xl">
            <div className="text-center space-y-5 sm:space-y-6">
              <div
                className={`text-5xl sm:text-6xl transition-transform duration-300 ${heartExplode ? 'scale-150 animate-ping' : 'hover:scale-110'} cursor-pointer`}
                onClick={() => {
                  setHeartExplode(true)
                  setTimeout(() => setHeartExplode(false), 600)
                }}
              >
                💌
              </div>
              <h1 className="text-3xl sm:text-4xl font-script font-bold text-rose-600 leading-tight">
                To My Dearest Pilla...
              </h1>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed px-2">
                Jashu, I've written something special just for you.
                <br />
                <span className="text-sm sm:text-base italic text-rose-500 block mt-3">
                  Answer a few questions from my heart, and I'll share what I've been wanting to tell you 💕
                </span>
              </p>
              <Button
                onClick={handleStartJourney}
                className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white text-base sm:text-lg py-6 sm:py-7 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse font-semibold"
              >
                Begin Our Journey 💕
              </Button>
              <p className="text-xs sm:text-sm text-gray-500 italic px-2">
                (Prepare yourself for all the feelings 🥺)
              </p>
            </div>
          </Card>
        </div>
      )}

      {/* Questions Page */}
      {currentPage === 'question' && (
        <div className="min-h-screen flex items-center justify-center p-4 sm:p-6">
          <div className="w-full max-w-md space-y-5 sm:space-y-6">
            {/* Progress bar with hearts */}
            <div className="flex items-center justify-center gap-2 flex-wrap">
              {[...Array(answered)].map((_, i) => (
                <Heart
                  key={i}
                  className="text-rose-500 w-4 h-4 sm:w-5 sm:h-5 fill-rose-500 animate-bounce"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>

            <div className="text-center text-sm sm:text-base text-gray-600 font-medium px-2">
              Question {answered + 1} of 6 {answered === 4 ? '(One more, Pilla! 💖)' : answered === 5 ? '(Final question! 👀)' : ''}
            </div>

            {/* Question Card */}
            <Card className="p-6 sm:p-8 bg-white/95 backdrop-blur-lg border-2 border-pink-200 shadow-2xl rounded-2xl">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 text-center leading-relaxed">
                {questions[currentQuestion].question}
              </h2>
              {questions[currentQuestion].funny && (
                <p className="text-sm italic text-rose-500 text-center mb-6">
                  {questions[currentQuestion].funny}
                </p>
              )}

              <div className="space-y-3">
                {questions[currentQuestion].options.map((option, idx) => (
                  <Button
                    key={idx}
                    onClick={handleAnswer}
                    className="w-full bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white font-semibold py-5 sm:py-6 text-base sm:text-lg rounded-xl transition-all duration-300 hover:shadow-lg active:scale-95 touch-manipulation"
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </Card>

            {/* Funny popup reaction */}
            {showFunnyPopup && (
              <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
                <div className="bg-white border-3 border-rose-400 rounded-full px-6 sm:px-8 py-4 sm:py-5 text-center animate-bounce shadow-2xl mx-4">
                  <p className="text-base font-bold text-rose-600">{funnyMessage}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Proposal Page - Will you be my gaaju bomma? */}
      {currentPage === 'proposal' && (
        <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
          {/* Animated background hearts */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(40)].map((_, i) => (
              <div
                key={i}
                className="absolute text-3xl sm:text-4xl md:text-5xl animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  opacity: 0.15,
                  animationDelay: `${Math.random() * 2}s`,
                }}
              >
                {'❤️💕💖✨🌹'[Math.floor(Math.random() * 5)]}
              </div>
            ))}
          </div>

          <Card className="w-full max-w-lg p-6 sm:p-8 md:p-10 bg-white/95 backdrop-blur-lg border-2 border-rose-300 shadow-2xl rounded-3xl relative z-10">
            <div className="text-center space-y-6">
              <div className="text-6xl sm:text-7xl animate-bounce">💝</div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-script font-bold text-rose-600 leading-tight px-2">
                One Last Question, Pilla...
              </h1>

              <div className="h-px bg-gradient-to-r from-transparent via-rose-400 to-transparent my-6"></div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-relaxed px-2">
                Will you be my gaaju bomma? 🎎
              </h2>

              <p className="text-sm sm:text-base text-gray-600 italic px-4">
                (Choose wisely... the No button is feeling shy 😏)
              </p>

              {/* Buttons Container */}
              <div className="relative h-32 sm:h-40 mt-8 flex items-center justify-center gap-4">
                {/* No Button - moves away and eventually hides */}
                {noAttempts < 5 && (
                  <Button
                    onClick={handleNoButtonClick}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-6 sm:px-8 py-4 sm:py-5 rounded-full text-base sm:text-lg font-bold transition-all duration-200 touch-manipulation"
                  >
                    No 😢
                  </Button>
                )}

                {/* Yes Button - grows bigger */}
                <Button
                  onClick={handleProposalYes}
                  className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-8 sm:px-10 py-5 sm:py-6 rounded-full text-lg sm:text-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse"
                  style={{
                    transform: `scale(${yesButtonScale})`,
                    transition: 'transform 0.3s ease-out',
                  }}
                >
                  YES! 💖
                </Button>
              </div>

              {noAttempts > 0 && (
                <p className="text-rose-600 font-semibold text-sm sm:text-base animate-bounce mt-4">
                  {noAttempts === 1 && "Aww, don't be shy! 🥺"}
                  {noAttempts === 2 && "The Yes button is getting bigger... hint hint! 😊"}
                  {noAttempts === 3 && "You know you want to say yes! 💕"}
                  {noAttempts === 4 && "Almost there... just click YES! 😍"}
                  {noAttempts >= 5 && "The No button gave up! Only YES remains! 💖"}
                </p>
              )}
            </div>
          </Card>
        </div>
      )}

      {/* Love Letter Page */}
      {currentPage === 'letter' && (
        <div className="min-h-screen flex items-center justify-center p-3 sm:p-4 py-8 sm:py-12">
          <div className={`w-full max-w-4xl transition-all duration-1000 ${letterVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            {/* Decorative elements */}
            <div className="hidden sm:block absolute top-10 left-10 text-4xl sm:text-6xl opacity-20 animate-pulse">🌹</div>
            <div className="hidden sm:block absolute top-20 right-20 text-4xl sm:text-6xl opacity-20 animate-pulse" style={{ animationDelay: '0.5s' }}>💕</div>
            <div className="hidden sm:block absolute bottom-20 left-20 text-4xl sm:text-6xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}>✨</div>
            <div className="hidden sm:block absolute bottom-10 right-10 text-4xl sm:text-6xl opacity-20 animate-pulse" style={{ animationDelay: '1.5s' }}>💖</div>

            {/* Letter container with premium design */}
            <div className="relative bg-gradient-to-br from-white via-rose-50/50 to-pink-100/60 backdrop-blur-xl border-2 sm:border-4 border-rose-300 shadow-[0_20px_60px_rgba(244,63,94,0.3)] rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-16 overflow-hidden">
              {/* Inner glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-rose-100/20 via-transparent to-pink-100/20 pointer-events-none"></div>

              {/* Animated shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 animate-shimmer pointer-events-none"></div>

              {/* Decorative corner flourishes */}
              <div className="absolute top-0 left-0 w-12 h-12 sm:w-24 sm:h-24 border-t-2 border-l-2 sm:border-t-4 sm:border-l-4 border-rose-400 rounded-tl-2xl sm:rounded-tl-3xl">
                <div className="absolute top-2 left-2 sm:top-4 sm:left-4 text-rose-400 text-xl sm:text-2xl">✿</div>
              </div>
              <div className="absolute top-0 right-0 w-12 h-12 sm:w-24 sm:h-24 border-t-2 border-r-2 sm:border-t-4 sm:border-r-4 border-rose-400 rounded-tr-2xl sm:rounded-tr-3xl">
                <div className="absolute top-2 right-2 sm:top-4 sm:right-4 text-rose-400 text-xl sm:text-2xl">✿</div>
              </div>
              <div className="absolute bottom-0 left-0 w-12 h-12 sm:w-24 sm:h-24 border-b-2 border-l-2 sm:border-b-4 sm:border-l-4 border-rose-400 rounded-bl-2xl sm:rounded-bl-3xl">
                <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 text-rose-400 text-xl sm:text-2xl">✿</div>
              </div>
              <div className="absolute bottom-0 right-0 w-12 h-12 sm:w-24 sm:h-24 border-b-2 border-r-2 sm:border-b-4 sm:border-r-4 border-rose-400 rounded-br-2xl sm:rounded-br-3xl">
                <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 text-rose-400 text-xl sm:text-2xl">✿</div>
              </div>

              {/* Floating rose petals */}
              <div className="absolute top-10 left-1/4 text-2xl opacity-20 animate-float">🌸</div>
              <div className="absolute top-20 right-1/4 text-2xl opacity-20 animate-float" style={{ animationDelay: '1s' }}>🌸</div>
              <div className="absolute bottom-20 left-1/3 text-2xl opacity-20 animate-float" style={{ animationDelay: '2s' }}>🌸</div>

              {/* Letter header with enhanced design */}
              <div className="relative text-center mb-6 sm:mb-10 z-10">
                <div className="flex justify-center items-center gap-3 mb-3 sm:mb-4">
                  <div className="text-rose-400 text-2xl sm:text-3xl animate-pulse">❦</div>
                  <Sparkles className="w-10 h-10 sm:w-12 sm:h-12 text-rose-500 animate-pulse" />
                  <div className="text-rose-400 text-2xl sm:text-3xl animate-pulse" style={{ animationDelay: '0.5s' }}>❦</div>
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-script font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-rose-600 bg-clip-text text-transparent mb-2 sm:mb-3 px-2 drop-shadow-sm">
                  A Letter From My Heart
                </h1>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="w-16 sm:w-24 h-px bg-gradient-to-r from-transparent to-rose-400"></div>
                  <div className="text-rose-400 text-xl">♥</div>
                  <div className="w-16 sm:w-24 h-px bg-gradient-to-l from-transparent to-rose-400"></div>
                </div>
              </div>

              {/* Letter content */}
              <div className="relative space-y-4 sm:space-y-6 text-gray-800 leading-relaxed z-10">
                {/* Enhanced Couple Photo */}
                <div className="flex justify-center mb-6 sm:mb-8">
                  <div className="relative group">
                    {/* Floating hearts around photo */}
                    <div className="absolute -top-4 -left-4 text-2xl animate-bounce opacity-70">💕</div>
                    <div className="absolute -top-4 -right-4 text-2xl animate-bounce opacity-70" style={{ animationDelay: '0.3s' }}>💕</div>
                    <div className="absolute -bottom-4 -left-4 text-2xl animate-bounce opacity-70" style={{ animationDelay: '0.6s' }}>💕</div>
                    <div className="absolute -bottom-4 -right-4 text-2xl animate-bounce opacity-70" style={{ animationDelay: '0.9s' }}>💕</div>

                    {/* Photo frame with double border and glow */}
                    <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-4 sm:border-[6px] border-rose-400 shadow-[0_0_30px_rgba(244,63,94,0.4)] group-hover:shadow-[0_0_50px_rgba(244,63,94,0.6)] transition-all duration-500 ring-4 ring-rose-200/50 ring-offset-4">
                      <img
                        src="/love.png"
                        alt="Teja and Jashu"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        onError={(e) => {
                          // Fallback if image not found
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.parentElement!.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-rose-200 to-pink-200 flex items-center justify-center text-6xl">💑</div>';
                        }}
                      />
                      {/* Overlay gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-rose-900/10 via-transparent to-transparent pointer-events-none"></div>
                    </div>

                    {/* Photo caption */}
                    <div className="text-center mt-3 sm:mt-4">
                      <p className="text-sm sm:text-base font-script text-rose-600 italic">Teja & Jashu (Pilla) 💖</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <div className="text-rose-400 text-2xl">❝</div>
                  <p className="text-xl sm:text-2xl md:text-3xl font-script text-rose-600 font-semibold">
                    My Dearest Jashu (Pilla),
                  </p>
                  <div className="text-rose-400 text-2xl">❞</div>
                </div>

                <p className="text-base sm:text-lg md:text-xl leading-relaxed">
                  Out of all the people in this vast world, somehow, miraculously, my heart chose <span className="font-bold text-rose-600 underline decoration-rose-300 decoration-wavy">you</span>. And every single day since, it keeps choosing you over and over again.
                </p>

                <p className="text-base sm:text-lg md:text-xl leading-relaxed">
                  You are my <span className="font-semibold text-rose-500 bg-rose-50 px-2 py-1 rounded">comfort</span> when the world feels heavy, my <span className="font-semibold text-rose-500 bg-rose-50 px-2 py-1 rounded">chaos</span> when life gets too predictable, my <span className="font-semibold text-rose-500 bg-rose-50 px-2 py-1 rounded">calm</span> in every storm, and my <span className="font-semibold text-rose-500 bg-rose-50 px-2 py-1 rounded">everything</span> in between.
                </p>

                {/* Highlighted quote box */}
                <div className="relative bg-gradient-to-br from-rose-50 to-pink-50 p-5 sm:p-7 rounded-2xl border-l-4 border-rose-400 shadow-inner my-2">
                  <div className="absolute top-2 left-2 text-rose-300 text-4xl opacity-40">"</div>
                  <p className="text-base sm:text-lg md:text-xl leading-relaxed pl-6 pr-6">
                    You make the ordinary moments feel <span className="italic font-semibold text-rose-600">extraordinary</span>. Your laugh is my favorite song. Your smile is my favorite view. Your presence is my favorite place to be.
                  </p>
                  <div className="absolute bottom-2 right-2 text-rose-300 text-4xl opacity-40">"</div>
                </div>

                <p className="text-lg md:text-xl">
                  Loving you is the <span className="font-bold text-rose-600">easiest thing</span> I've ever done. It's like breathing—natural, essential, and something I never want to stop. Being with you feels like coming home, no matter where we are.
                </p>

                <p className="text-lg md:text-xl">
                  I want you to know that you are <span className="font-bold text-rose-600">cherished</span>, you are <span className="font-bold text-rose-600">adored</span>, and you are <span className="font-bold text-rose-600">loved</span> beyond measure. Not just today, not just tomorrow, but for every single moment that follows.
                </p>

                <p className="text-base sm:text-lg md:text-xl bg-gradient-to-r from-rose-100 to-pink-100 p-4 sm:p-6 rounded-xl sm:rounded-2xl text-center font-semibold">
                  You are my greatest adventure, my sweetest dream, and my forever person. 💕
                </p>

                {/* Signature */}
                <div className="pt-6 sm:pt-8 text-right">
                  <p className="text-lg sm:text-xl md:text-2xl font-script text-rose-600 font-bold mb-2">
                    Forever and always yours,
                  </p>
                  <p className="text-2xl sm:text-3xl font-script text-rose-700 font-bold">
                    Your Tejuluuu 💖
                  </p>
                </div>
              </div>

              {/* Bottom decoration */}
              <div className="mt-8 sm:mt-12 flex justify-center gap-3 sm:gap-4">
                <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-rose-500 fill-rose-500 animate-pulse" />
                <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-rose-600 fill-rose-600 animate-pulse" style={{ animationDelay: '0.2s' }} />
                <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-rose-500 fill-rose-500 animate-pulse" style={{ animationDelay: '0.4s' }} />
              </div>

              {/* Gift Button */}
              {showGiftButton && (
                <div className="mt-8 sm:mt-10 text-center animate-fadeIn">
                  <Button
                    onClick={handleGiftClick}
                    className="bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 hover:from-purple-600 hover:via-pink-600 hover:to-rose-600 text-white px-8 sm:px-12 py-4 sm:py-5 text-lg sm:text-xl rounded-full font-bold shadow-xl hover:shadow-2xl transition-all duration-300 animate-bounce"
                  >
                    🎁 Open Your Gift! 🎁
                  </Button>
                </div>
              )}


            </div>
          </div>
        </div>
      )}

      {/* Gift Popup Modal - Progressive Steps */}
      {showGiftPopup && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border-4 border-rose-300 animate-scaleIn relative overflow-hidden max-h-[90vh] overflow-y-auto">
            {/* Decorative background */}
            <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 opacity-60"></div>

            {/* Confetti effect for final message */}
            {giftClicks >= 5 && (
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(40)].map((_, i) => {
                  const emojis = ['🎉', '💖', '🌹', '✨', '💕', '🎊', '⭐'];
                  return (
                    <div
                      key={i}
                      className="absolute text-2xl animate-bounce"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 2}s`,
                        opacity: 0.7,
                      }}
                    >
                      {emojis[Math.floor(Math.random() * emojis.length)]}
                    </div>
                  );
                })}
              </div>
            )}

            <div className="relative z-10">
              {/* Header */}
              <div className="text-center mb-6">
                <div className="text-6xl mb-3 animate-bounce">
                  {giftClicks >= 5 ? '💝' : '🎁'}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-rose-600 mb-2">
                  {giftClicks >= 5 ? 'Your Special Gift!' : 'Opening Your Gift...'}
                </h2>
              </div>

              {/* Single Active Step View */}
              <div className="mb-8 min-h-[160px] flex flex-col justify-center">
                {giftClicks === 1 && (
                  <div className="bg-rose-100 border-2 border-rose-300 p-6 rounded-2xl animate-scaleIn shadow-md text-center">
                    <div className="text-4xl mb-3">🎁</div>
                    <h3 className="text-xl font-bold text-rose-700 mb-2">Step 1: Found it!</h3>
                    <p className="text-gray-700 text-lg">
                      Your gift has already reached you! (It's me, silly! 😄)
                    </p>
                  </div>
                )}

                {giftClicks === 2 && (
                  <div className="bg-pink-100 border-2 border-pink-300 p-6 rounded-2xl animate-scaleIn shadow-md text-center">
                    <div className="text-4xl mb-3">⏰</div>
                    <h3 className="text-xl font-bold text-pink-700 mb-2">Step 2: Wait...</h3>
                    <p className="text-gray-700 text-lg">
                      A new one is waiting for you! 🎉
                    </p>
                  </div>
                )}

                {giftClicks === 3 && (
                  <div className="bg-purple-100 border-2 border-purple-300 p-6 rounded-2xl animate-scaleIn shadow-md text-center">
                    <div className="text-4xl mb-3">💝</div>
                    <h3 className="text-xl font-bold text-purple-700 mb-2">Step 3: Unwrapping...</h3>
                    <p className="text-gray-700 text-lg">
                      Take me! I am your gift! (Yes, I'm serious! 😂)
                    </p>
                  </div>
                )}

                {giftClicks === 4 && (
                  <div className="bg-rose-100 border-2 border-rose-300 p-6 rounded-2xl animate-scaleIn shadow-md text-center">
                    <div className="text-4xl mb-3">😅</div>
                    <h3 className="text-xl font-bold text-rose-700 mb-2">Step 4: Just kidding...</h3>
                    <p className="text-gray-700 text-lg">
                      But not really! 🤭
                    </p>
                  </div>
                )}

                {/* Step 5 - Final Message */}
                {giftClicks >= 5 && (
                  <div className="bg-gradient-to-br from-rose-200 to-pink-200 border-4 border-rose-400 p-6 rounded-2xl animate-scaleIn shadow-lg">
                    <div className="text-center">
                      <div className="text-4xl mb-3">🌹💖🌹</div>
                      <p className="text-lg font-bold text-rose-700 mb-3">
                        💖 Something special will reach you soon!
                      </p>
                      <div className="text-3xl my-4">🌹</div>
                      <p className="text-2xl font-bold text-pink-600 mb-2">
                        Happy Valentine's Day!
                      </p>
                      <div className="text-3xl my-4">🌹</div>
                      <p className="text-xl font-semibold text-rose-600">
                        Love you so much raaa! 💕✨
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                {giftClicks < 5 ? (
                  <>
                    <Button
                      onClick={handleGiftClick}
                      className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 hover:from-purple-600 hover:via-pink-600 hover:to-rose-600 text-white py-4 rounded-full font-bold shadow-lg text-xl animate-pulse"
                    >
                      Next Step ➡
                    </Button>
                  </>
                ) : (
                  <Button
                    onClick={() => setShowGiftPopup(false)}
                    className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white py-4 rounded-full font-bold shadow-lg text-lg"
                  >
                    Love you too! 💕
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
          }
          25% {
            transform: translateY(-30px) translateX(15px) rotate(8deg);
          }
          50% {
            transform: translateY(-50px) translateX(-15px) rotate(-8deg);
          }
          75% {
            transform: translateY(-30px) translateX(15px) rotate(8deg);
          }
        }
      `}</style>
    </div>
  )
}
