import { useState, useRef, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight, ArrowLeft, HeadphonesIcon, Sparkles,
  CheckCircle2, AlertTriangle, Volume2, Phone, Mail,
  User, MapPin, Calendar, Play, Pause, Ear, Activity
} from 'lucide-react'

// PART 1: Screening Quiz Questions
const questions = [
  { q: 'Do you often ask people to repeat themselves?', options: ['Never', 'Sometimes', 'Often', 'Always'] },
  { q: 'Do you have difficulty hearing in noisy environments?', options: ['Never', 'Sometimes', 'Often', 'Always'] },
  { q: 'Do you turn up the TV/phone volume higher than others prefer?', options: ['Never', 'Sometimes', 'Often', 'Always'] },
  { q: 'Do you have ringing or buzzing sounds in your ears (tinnitus)?', options: ['Never', 'Sometimes', 'Often', 'Always'] },
  { q: 'Do you have difficulty hearing women\'s or children\'s voices?', options: ['Never', 'Sometimes', 'Often', 'Always'] },
  { q: 'Have you been exposed to loud noise (work, music, etc.)?', options: ['Never', 'Sometimes', 'Often', 'Always'] },
  { q: 'Do you feel people around you mumble or speak unclearly?', options: ['Never', 'Sometimes', 'Often', 'Always'] },
  { q: 'Do you avoid social gatherings because of hearing difficulty?', options: ['Never', 'Sometimes', 'Often', 'Always'] },
]

const scoreMap = { Never: 0, Sometimes: 1, Often: 2, Always: 3 }

// PART 2: Sound Test Frequencies
const frequencies = [
  { hz: 250, label: '250 Hz', desc: 'Low frequency (bass sounds)' },
  { hz: 500, label: '500 Hz', desc: 'Low-mid frequency' },
  { hz: 1000, label: '1000 Hz', desc: 'Mid frequency (speech range)' },
  { hz: 2000, label: '2000 Hz', desc: 'Mid-high frequency (speech clarity)' },
  { hz: 4000, label: '4000 Hz', desc: 'High frequency' },
  { hz: 8000, label: '8000 Hz', desc: 'Very high frequency' },
]

// Audio context for generating tones
const playTone = (frequency, duration = 1.5, volume = 0.3) => {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)()
  const oscillator = audioContext.createOscillator()
  const gainNode = audioContext.createGain()
  
  oscillator.connect(gainNode)
  gainNode.connect(audioContext.destination)
  
  oscillator.frequency.value = frequency
  oscillator.type = 'sine'
  gainNode.gain.value = volume
  
  // Fade in/out for smoother sound
  gainNode.gain.setValueAtTime(0, audioContext.currentTime)
  gainNode.gain.linearRampToValueAtTime(volume, audioContext.currentTime + 0.1)
  gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + duration - 0.1)
  
  oscillator.start(audioContext.currentTime)
  oscillator.stop(audioContext.currentTime + duration)
  
  return { oscillator, audioContext }
}

export default function OnlineHearingTestPage() {
  // Stage: intro, testChoice, quiz, quizResult, headphones, calibration, soundTest, soundResult, form, thankyou
  const [stage, setStage] = useState('intro')
  
  // PART 1: Quiz State
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState([])
  
  // PART 2: Sound Test State
  const [currentFreq, setCurrentFreq] = useState(0)
  const [soundResults, setSoundResults] = useState({ left: [], right: [] })
  const [currentEar, setCurrentEar] = useState('left') // left, right
  const [isPlaying, setIsPlaying] = useState(false)
  const [calibrationVolume, setCalibrationVolume] = useState(0.3)
  
  // Form State
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', city: '', age: '' })

  // PART 1: Quiz Handlers
  const handleAnswer = (answer) => {
    const newAnswers = [...answers, answer]
    setAnswers(newAnswers)
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1)
    } else {
      setStage('quizResult')
    }
  }

  const totalScore = answers.reduce((sum, a) => sum + scoreMap[a], 0)
  const maxScore = questions.length * 3
  const percentage = Math.round((totalScore / maxScore) * 100)

  const getQuizResult = () => {
    if (percentage <= 20) return { level: 'Normal', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200', msg: 'Your hearing appears to be within the normal range. However, regular check-ups are recommended.' }
    if (percentage <= 45) return { level: 'Mild Concern', color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200', msg: 'You may have mild hearing difficulty. We recommend a professional hearing evaluation.' }
    if (percentage <= 70) return { level: 'Moderate Concern', color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200', msg: 'You show signs of moderate hearing difficulty. A comprehensive hearing test is strongly recommended.' }
    return { level: 'Significant Concern', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', msg: 'Your responses indicate significant hearing difficulty. Please book a professional evaluation as soon as possible.' }
  }

  // PART 2: Sound Test Handlers
  const playCurrentTone = () => {
    setIsPlaying(true)
    playTone(frequencies[currentFreq].hz, 2, calibrationVolume)
    setTimeout(() => setIsPlaying(false), 2000)
  }

  const handleSoundResponse = (heard) => {
    const newResults = { ...soundResults }
    newResults[currentEar] = [...newResults[currentEar], { freq: frequencies[currentFreq].hz, heard }]
    setSoundResults(newResults)

    if (currentFreq < frequencies.length - 1) {
      setCurrentFreq(currentFreq + 1)
    } else if (currentEar === 'left') {
      // Switch to right ear
      setCurrentEar('right')
      setCurrentFreq(0)
    } else {
      // Test complete
      setStage('soundResult')
    }
  }

  const getSoundTestResult = () => {
    const leftMissed = soundResults.left.filter(r => !r.heard).length
    const rightMissed = soundResults.right.filter(r => !r.heard).length
    const totalMissed = leftMissed + rightMissed
    const totalTests = frequencies.length * 2

    if (totalMissed === 0) return { level: 'Excellent', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200', risk: 'Low Risk', msg: 'You heard all test frequencies. Your hearing appears to be within normal range.' }
    if (totalMissed <= 2) return { level: 'Good', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200', risk: 'Low-Moderate Risk', msg: 'You missed a few frequencies. Minor hearing difficulty may be present.' }
    if (totalMissed <= 5) return { level: 'Fair', color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200', risk: 'Moderate Risk', msg: 'You missed several frequencies. We recommend a professional hearing evaluation.' }
    if (totalMissed <= 8) return { level: 'Concerning', color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200', risk: 'High Risk', msg: 'Significant hearing difficulty detected. Please schedule a clinical evaluation.' }
    return { level: 'Significant Loss', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', risk: 'Very High Risk', msg: 'You missed most test frequencies. Urgent professional evaluation is strongly recommended.' }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setStage('thankyou')
  }

  const resetTest = () => {
    setStage('intro')
    setCurrentQ(0)
    setAnswers([])
    setCurrentFreq(0)
    setSoundResults({ left: [], right: [] })
    setCurrentEar('left')
    setFormData({ name: '', phone: '', email: '', city: '', age: '' })
  }

  return (
    <>
      <Helmet>
        <title>Free Online Hearing Test | The Hearing Matters</title>
        <meta name="description" content="Take our free online hearing screening test from home. Quick 5-minute assessment to check your hearing health." />
      </Helmet>

      <section className="relative min-h-[80vh] flex items-center mesh-gradient overflow-hidden pt-20 md:pt-24">
        <div className="container-custom relative z-10 py-12 md:py-20">
          <AnimatePresence mode="wait">
            {/* INTRO - Test Choice */}
            {stage === 'intro' && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-3xl mx-auto text-center"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-primary-100 flex items-center justify-center">
                  <HeadphonesIcon className="w-10 h-10 text-primary-600" />
                </div>
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100/60 rounded-full text-primary-700 text-sm font-semibold mb-6">
                  <Sparkles className="w-4 h-4" /> Free Online Screening
                </span>
                <h1 className="text-4xl md:text-5xl font-extrabold font-heading text-dark-950">
                  Online <span className="gradient-text">Hearing Test</span>
                </h1>
                <p className="text-dark-500 mt-4 text-lg leading-relaxed">
                  Choose your preferred screening method. Both tests are free and take about 5 minutes.
                </p>

                <div className="grid md:grid-cols-2 gap-6 mt-10">
                  {/* PART 1: Screening Quiz */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setStage('quiz')}
                    className="bg-white rounded-2xl border-2 border-gray-100 p-8 text-left hover:border-primary-400 hover:shadow-lg transition-all"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center mb-4">
                      <Activity className="w-7 h-7 text-primary-600" />
                    </div>
                    <h3 className="text-xl font-bold font-heading text-dark-900 mb-2">Screening Quiz</h3>
                    <p className="text-dark-500 text-sm mb-4">Answer 8 questions about your hearing habits and experiences.</p>
                    <ul className="space-y-2 text-sm text-dark-600">
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary-600" /> No headphones required</li>
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary-600" /> 3-5 minutes</li>
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary-600" /> Instant results</li>
                    </ul>
                    <span className="inline-flex items-center gap-2 text-primary-600 font-semibold mt-4">
                      Start Quiz <ArrowRight className="w-4 h-4" />
                    </span>
                  </motion.button>

                  {/* PART 2: Sound Test */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setStage('headphones')}
                    className="bg-white rounded-2xl border-2 border-gray-100 p-8 text-left hover:border-primary-400 hover:shadow-lg transition-all"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-accent-50 flex items-center justify-center mb-4">
                      <Volume2 className="w-7 h-7 text-accent-600" />
                    </div>
                    <h3 className="text-xl font-bold font-heading text-dark-900 mb-2">Sound Test</h3>
                    <p className="text-dark-500 text-sm mb-4">Listen to tones at different frequencies and test your hearing range.</p>
                    <ul className="space-y-2 text-sm text-dark-600">
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-accent-600" /> Headphones required</li>
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-accent-600" /> 5-7 minutes</li>
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-accent-600" /> Audiogram results</li>
                    </ul>
                    <span className="inline-flex items-center gap-2 text-accent-600 font-semibold mt-4">
                      Start Sound Test <ArrowRight className="w-4 h-4" />
                    </span>
                  </motion.button>
                </div>

                <div className="mt-8 p-4 rounded-xl bg-yellow-50 border border-yellow-200 text-yellow-700 text-sm flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span><strong>Disclaimer:</strong> This screening does not replace a clinical diagnostic evaluation. It is designed to give you an initial indication of your hearing health.</span>
                </div>
              </motion.div>
            )}

            {/* QUIZ */}
            {stage === 'quiz' && (
              <motion.div
                key={`q-${currentQ}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="max-w-2xl mx-auto"
              >
                {/* Progress */}
                <div className="mb-8">
                  <div className="flex justify-between text-sm text-dark-400 mb-2">
                    <span>Question {currentQ + 1} of {questions.length}</span>
                    <span>{Math.round(((currentQ + 1) / questions.length) * 100)}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
                      initial={{ width: `${(currentQ / questions.length) * 100}%` }}
                      animate={{ width: `${((currentQ + 1) / questions.length) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-8">
                  <h2 className="text-xl md:text-2xl font-bold font-heading text-dark-950 mb-8">
                    {questions[currentQ].q}
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    {questions[currentQ].options.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleAnswer(opt)}
                        className="p-4 rounded-xl border-2 border-gray-100 text-dark-700 font-medium hover:border-primary-400 hover:bg-primary-50 hover:text-primary-700 transition-all text-left"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* QUIZ RESULT */}
            {stage === 'quizResult' && (
              <motion.div
                key="quizResult"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-2xl mx-auto text-center"
              >
                <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-8 md:p-12">
                  <h2 className="text-2xl md:text-3xl font-extrabold font-heading text-dark-950 mb-6">
                    Your Screening Result
                  </h2>

                  {/* Score circle */}
                  <div className="relative w-40 h-40 mx-auto mb-6">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="52" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                      <circle cx="60" cy="60" r="52" fill="none" stroke="url(#grad)" strokeWidth="8" strokeLinecap="round"
                        strokeDasharray={`${percentage * 3.27} ${327 - percentage * 3.27}`} />
                      <defs>
                        <linearGradient id="grad"><stop offset="0%" stopColor="#07c4b0" /><stop offset="100%" stopColor="#14b8a6" /></linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-3xl font-extrabold text-dark-900">{percentage}%</span>
                    </div>
                  </div>

                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4 ${getQuizResult().bg} ${getQuizResult().color} border ${getQuizResult().border}`}>
                    {getQuizResult().level}
                  </div>
                  <p className="text-dark-500 leading-relaxed mb-8">{getQuizResult().msg}</p>

                  <div className="p-4 rounded-xl bg-primary-50 border border-primary-100 text-primary-700 text-sm mb-6">
                    <strong>Recommendation:</strong> Based on your responses, we recommend a full audiological evaluation at our clinic for accurate diagnosis.
                  </div>

                  <button onClick={() => setStage('form')} className="btn-primary text-base">
                    Book Free Consultation <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* HEADPHONES INSTRUCTION */}
            {stage === 'headphones' && (
              <motion.div
                key="headphones"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-2xl mx-auto text-center"
              >
                <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-8 md:p-12">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-accent-50 flex items-center justify-center">
                    <HeadphonesIcon className="w-12 h-12 text-accent-600" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-extrabold font-heading text-dark-950 mb-4">
                    Put On Your Headphones
                  </h2>
                  <p className="text-dark-500 leading-relaxed mb-6">
                    For accurate results, please use headphones or earphones. Make sure they are properly positioned on both ears.
                  </p>
                  
                  <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left">
                    <h3 className="font-semibold text-dark-900 mb-4">Before you begin:</h3>
                    <ul className="space-y-3 text-dark-600 text-sm">
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                        <span>Use headphones or earphones (not speakers)</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                        <span>Find a quiet environment with minimal background noise</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                        <span>Set your device volume to about 50%</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                        <span>Make sure Left (L) and Right (R) are correctly positioned</span>
                      </li>
                    </ul>
                  </div>

                  <div className="flex gap-4 justify-center">
                    <button onClick={() => setStage('intro')} className="btn-secondary">
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <button onClick={() => setStage('calibration')} className="btn-primary">
                      I'm Ready <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* VOLUME CALIBRATION */}
            {stage === 'calibration' && (
              <motion.div
                key="calibration"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-2xl mx-auto text-center"
              >
                <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-8 md:p-12">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary-50 flex items-center justify-center">
                    <Volume2 className="w-12 h-12 text-primary-600" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-extrabold font-heading text-dark-950 mb-4">
                    Volume Calibration
                  </h2>
                  <p className="text-dark-500 leading-relaxed mb-6">
                    Adjust the volume so you can hear the test tone clearly but comfortably. This ensures accurate test results.
                  </p>

                  <div className="bg-gray-50 rounded-xl p-6 mb-6">
                    <button
                      onClick={() => playTone(1000, 2, calibrationVolume)}
                      className="w-20 h-20 mx-auto rounded-full bg-primary-500 hover:bg-primary-600 flex items-center justify-center transition-colors mb-4"
                    >
                      <Play className="w-8 h-8 text-white ml-1" />
                    </button>
                    <p className="text-dark-600 text-sm mb-4">Click to play test tone (1000 Hz)</p>
                    
                    <div className="max-w-xs mx-auto">
                      <label className="block text-sm font-medium text-dark-700 mb-2">Adjust Volume</label>
                      <input
                        type="range"
                        min="0.1"
                        max="0.6"
                        step="0.05"
                        value={calibrationVolume}
                        onChange={(e) => setCalibrationVolume(parseFloat(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
                      />
                      <div className="flex justify-between text-xs text-dark-400 mt-1">
                        <span>Softer</span>
                        <span>Louder</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-dark-400 text-sm mb-6">
                    Can you hear the tone clearly? If yes, proceed to the test.
                  </p>

                  <div className="flex gap-4 justify-center">
                    <button onClick={() => setStage('headphones')} className="btn-secondary">
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <button onClick={() => setStage('soundTest')} className="btn-primary">
                      Start Test <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SOUND TEST */}
            {stage === 'soundTest' && (
              <motion.div
                key={`sound-${currentEar}-${currentFreq}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="max-w-2xl mx-auto"
              >
                {/* Progress */}
                <div className="mb-8">
                  <div className="flex justify-between text-sm text-dark-400 mb-2">
                    <span className="font-medium">
                      {currentEar === 'left' ? '👂 Left Ear' : '👂 Right Ear'} - {frequencies[currentFreq].label}
                    </span>
                    <span>
                      {currentEar === 'left' ? currentFreq + 1 : frequencies.length + currentFreq + 1} of {frequencies.length * 2}
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-accent-500 to-accent-600 rounded-full"
                      initial={{ width: '0%' }}
                      animate={{ 
                        width: `${((currentEar === 'left' ? currentFreq : frequencies.length + currentFreq) / (frequencies.length * 2)) * 100}%` 
                      }}
                    />
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-8 text-center">
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 ${currentEar === 'left' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'}`}>
                    <Ear className="w-4 h-4" />
                    Testing {currentEar === 'left' ? 'Left' : 'Right'} Ear
                  </div>

                  <h2 className="text-xl md:text-2xl font-bold font-heading text-dark-950 mb-2">
                    {frequencies[currentFreq].label}
                  </h2>
                  <p className="text-dark-400 text-sm mb-8">{frequencies[currentFreq].desc}</p>

                  {/* Play Button */}
                  <button
                    onClick={playCurrentTone}
                    disabled={isPlaying}
                    className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center transition-all mb-8 ${
                      isPlaying 
                        ? 'bg-accent-100 cursor-not-allowed' 
                        : 'bg-accent-500 hover:bg-accent-600 hover:scale-105'
                    }`}
                  >
                    {isPlaying ? (
                      <div className="w-8 h-8 border-4 border-accent-600 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Play className="w-10 h-10 text-white ml-1" />
                    )}
                  </button>

                  <p className="text-dark-500 mb-6">
                    {isPlaying ? 'Playing tone...' : 'Click to play the tone, then answer below'}
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => handleSoundResponse(true)}
                      className="p-4 rounded-xl border-2 border-green-200 bg-green-50 text-green-700 font-semibold hover:bg-green-100 hover:border-green-400 transition-all"
                    >
                      <CheckCircle2 className="w-6 h-6 mx-auto mb-2" />
                      I Heard It
                    </button>
                    <button
                      onClick={() => handleSoundResponse(false)}
                      className="p-4 rounded-xl border-2 border-red-200 bg-red-50 text-red-700 font-semibold hover:bg-red-100 hover:border-red-400 transition-all"
                    >
                      <AlertTriangle className="w-6 h-6 mx-auto mb-2" />
                      I Didn't Hear It
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SOUND TEST RESULT */}
            {stage === 'soundResult' && (
              <motion.div
                key="soundResult"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-3xl mx-auto"
              >
                <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-8 md:p-12">
                  <h2 className="text-2xl md:text-3xl font-extrabold font-heading text-dark-950 mb-6 text-center">
                    Your Audiogram Results
                  </h2>

                  {/* Result Badge */}
                  <div className="text-center mb-8">
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-2 ${getSoundTestResult().bg} ${getSoundTestResult().color} border ${getSoundTestResult().border}`}>
                      {getSoundTestResult().level}
                    </div>
                    <p className={`text-sm font-medium ${getSoundTestResult().color}`}>{getSoundTestResult().risk}</p>
                  </div>

                  {/* Audiogram Chart */}
                  <div className="bg-gray-50 rounded-xl p-6 mb-6">
                    <h3 className="font-semibold text-dark-900 mb-4 text-center">Frequency Response</h3>
                    <div className="grid grid-cols-2 gap-6">
                      {/* Left Ear */}
                      <div>
                        <p className="text-sm font-medium text-blue-600 mb-3 text-center">👂 Left Ear</p>
                        <div className="space-y-2">
                          {soundResults.left.map((result, i) => (
                            <div key={i} className="flex items-center justify-between text-sm">
                              <span className="text-dark-600">{result.freq} Hz</span>
                              <span className={result.heard ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
                                {result.heard ? '✓ Heard' : '✗ Not Heard'}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                      {/* Right Ear */}
                      <div>
                        <p className="text-sm font-medium text-purple-600 mb-3 text-center">👂 Right Ear</p>
                        <div className="space-y-2">
                          {soundResults.right.map((result, i) => (
                            <div key={i} className="flex items-center justify-between text-sm">
                              <span className="text-dark-600">{result.freq} Hz</span>
                              <span className={result.heard ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
                                {result.heard ? '✓ Heard' : '✗ Not Heard'}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-dark-500 leading-relaxed mb-6 text-center">{getSoundTestResult().msg}</p>

                  <div className="p-4 rounded-xl bg-primary-50 border border-primary-100 text-primary-700 text-sm mb-6">
                    <strong>Recommendation:</strong> Based on your responses, we recommend a full audiological evaluation at our clinic for accurate diagnosis and personalized treatment plan.
                  </div>

                  <div className="p-4 rounded-xl bg-yellow-50 border border-yellow-200 text-yellow-700 text-sm mb-6 flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                    <span><strong>Disclaimer:</strong> This online screening does not replace a clinical diagnostic evaluation. Results may vary based on equipment and environment.</span>
                  </div>

                  <div className="flex gap-4 justify-center">
                    <button onClick={resetTest} className="btn-secondary">
                      Take Test Again
                    </button>
                    <button onClick={() => setStage('form')} className="btn-primary">
                      Book Consultation <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* FORM */}
            {stage === 'form' && (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="max-w-lg mx-auto"
              >
                <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-8">
                  <h2 className="text-2xl font-bold font-heading text-dark-950 mb-2">Get Your Detailed Report</h2>
                  <p className="text-dark-400 text-sm mb-6">Fill in your details and our audiologist will contact you.</p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {[
                      { name: 'name', label: 'Full Name', type: 'text', icon: User, placeholder: 'Your full name' },
                      { name: 'phone', label: 'Phone Number', type: 'tel', icon: Phone, placeholder: '+92 300 1234567' },
                      { name: 'email', label: 'Email Address', type: 'email', icon: Mail, placeholder: 'your@email.com' },
                      { name: 'city', label: 'City', type: 'text', icon: MapPin, placeholder: 'Islamabad' },
                      { name: 'age', label: 'Age', type: 'number', icon: Calendar, placeholder: '30' },
                    ].map((field) => (
                      <div key={field.name}>
                        <label className="block text-sm font-medium text-dark-700 mb-1.5">{field.label}</label>
                        <div className="relative">
                          <field.icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-300" />
                          <input
                            type={field.type}
                            required
                            placeholder={field.placeholder}
                            value={formData[field.name]}
                            onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-dark-900 placeholder:text-dark-300 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
                          />
                        </div>
                      </div>
                    ))}
                    <button type="submit" className="btn-primary w-full text-base mt-2">
                      Submit & Get Report <ArrowRight className="w-5 h-5" />
                    </button>
                  </form>
                </div>
              </motion.div>
            )}

            {/* THANK YOU */}
            {stage === 'thankyou' && (
              <motion.div
                key="thankyou"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-lg mx-auto text-center"
              >
                <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-8 md:p-12">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle2 className="w-10 h-10 text-green-600" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-extrabold font-heading text-dark-950 mb-3">Thank You!</h2>
                  <p className="text-dark-500 leading-relaxed">
                    Your hearing screening results have been recorded. Our audiologist will contact you within 24 hours to schedule your comprehensive evaluation.
                  </p>
                  <a
                    href="https://wa.me/923001234567?text=Hi%2C%20I%20just%20completed%20the%20online%20hearing%20test%20and%20would%20like%20to%20book%20an%20appointment."
                    target="_blank" rel="noopener noreferrer"
                    className="btn-whatsapp mt-6 text-base"
                  >
                    Chat on WhatsApp for Faster Response
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}
