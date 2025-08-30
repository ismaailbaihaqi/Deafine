import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  ChevronRight, 
  ChevronLeft,
  Briefcase,
  GraduationCap,
  Heart,
  Mic,
  Eye,
  Hand,
  MessageSquare,
  Volume2,
  CheckCircle,
  Star,
  Target,
  Users,
  Clock,
  Award,
  ArrowRight,
  Lightbulb,
  Zap
} from 'lucide-react';

interface AssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (results: AssessmentResults) => void;
}

interface AssessmentResults {
  primaryGoal: 'employment' | 'learning' | 'wellness' | 'communication';
  experienceLevel: 'beginner' | 'intermediate' | 'advanced';
  communicationPreferences: string[];
  skillAreas: string[];
  accessibility: {
    signLanguage: boolean;
    visualLearning: boolean;
    textBased: boolean;
    slowPaced: boolean;
  };
  personalizedPath: string;
}

interface Question {
  id: string;
  type: 'single' | 'multiple' | 'scale' | 'preference';
  title: string;
  description?: string;
  options: Option[];
  required: boolean;
}

interface Option {
  id: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  value: any;
}

const assessmentQuestions: Question[] = [
  {
    id: 'primary-goal',
    type: 'single',
    title: 'What brings you to Deafine today?',
    description: 'Choose your primary goal to help us personalize your experience',
    required: true,
    options: [
      {
        id: 'employment',
        label: 'Find Employment',
        description: 'Looking for deaf-friendly job opportunities',
        icon: <Briefcase className="w-6 h-6 sm:w-8 sm:h-8" />,
        value: 'employment'
      },
      {
        id: 'learning',
        label: 'Learn New Skills',
        description: 'Develop skills through accessible workshops',
        icon: <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8" />,
        value: 'learning'
      },
      {
        id: 'wellness',
        label: 'Mental Wellness',
        description: 'Access mental health support and resources',
        icon: <Heart className="w-6 h-6 sm:w-8 sm:h-8" />,
        value: 'wellness'
      },
      {
        id: 'communication',
        label: 'Communication Tools',
        description: 'Use speech-to-text and communication aids',
        icon: <MessageSquare className="w-6 h-6 sm:w-8 sm:h-8" />,
        value: 'communication'
      }
    ]
  },
  {
    id: 'experience-level',
    type: 'single',
    title: 'What\'s your current professional level?',
    description: 'This helps us recommend appropriate opportunities',
    required: true,
    options: [
      {
        id: 'beginner',
        label: 'Entry Level / Student',
        description: 'New to the workforce or recent graduate',
        icon: <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6" />,
        value: 'beginner'
      },
      {
        id: 'intermediate',
        label: 'Mid-Level Professional',
        description: '2-5 years of work experience',
        icon: <Target className="w-5 h-5 sm:w-6 sm:h-6" />,
        value: 'intermediate'
      },
      {
        id: 'advanced',
        label: 'Senior Professional',
        description: '5+ years of experience or leadership role',
        icon: <Award className="w-5 h-5 sm:w-6 sm:h-6" />,
        value: 'advanced'
      }
    ]
  },
  {
    id: 'communication-preferences',
    type: 'multiple',
    title: 'How do you prefer to communicate?',
    description: 'Select all that apply - this helps us tailor the interface',
    required: true,
    options: [
      {
        id: 'sign-language',
        label: 'Sign Language (ASL)',
        description: 'Primary communication method',
        icon: <Hand className="w-5 h-5 sm:w-6 sm:h-6" />,
        value: 'sign-language'
      },
      {
        id: 'written-text',
        label: 'Written Text',
        description: 'Chat and text-based communication',
        icon: <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />,
        value: 'written-text'
      },
      {
        id: 'visual-cues',
        label: 'Visual Cues',
        description: 'Icons, images, and visual indicators',
        icon: <Eye className="w-5 h-5 sm:w-6 sm:h-6" />,
        value: 'visual-cues'
      },
      {
        id: 'lip-reading',
        label: 'Lip Reading',
        description: 'Reading lips and facial expressions',
        icon: <Volume2 className="w-5 h-5 sm:w-6 sm:h-6" />,
        value: 'lip-reading'
      }
    ]
  },
  {
    id: 'skill-areas',
    type: 'multiple',
    title: 'Which areas interest you most?',
    description: 'We\'ll prioritize content in these areas',
    required: false,
    options: [
      {
        id: 'technology',
        label: 'Technology',
        description: 'Programming, web design, IT',
        icon: <Zap className="w-5 h-5 sm:w-6 sm:h-6" />,
        value: 'technology'
      },
      {
        id: 'design',
        label: 'Design',
        description: 'Graphic design, UX/UI, creative',
        icon: <Star className="w-5 h-5 sm:w-6 sm:h-6" />,
        value: 'design'
      },
      {
        id: 'business',
        label: 'Business',
        description: 'Marketing, sales, management',
        icon: <Briefcase className="w-5 h-5 sm:w-6 sm:h-6" />,
        value: 'business'
      },
      {
        id: 'education',
        label: 'Education',
        description: 'Teaching, training, curriculum',
        icon: <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />,
        value: 'education'
      },
      {
        id: 'healthcare',
        label: 'Healthcare',
        description: 'Medical, therapy, wellness',
        icon: <Heart className="w-5 h-5 sm:w-6 sm:h-6" />,
        value: 'healthcare'
      },
      {
        id: 'communication',
        label: 'Communication',
        description: 'Writing, media, interpretation',
        icon: <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />,
        value: 'communication'
      }
    ]
  },
  {
    id: 'accessibility-needs',
    type: 'multiple',
    title: 'What accessibility features are most important to you?',
    description: 'Help us optimize your experience',
    required: true,
    options: [
      {
        id: 'sign-language-support',
        label: 'Sign Language Interpretation',
        description: 'ASL interpreters for video content',
        icon: <Hand className="w-5 h-5 sm:w-6 sm:h-6" />,
        value: 'signLanguage'
      },
      {
        id: 'visual-learning',
        label: 'Visual Learning Materials',
        description: 'Diagrams, infographics, visual guides',
        icon: <Eye className="w-5 h-5 sm:w-6 sm:h-6" />,
        value: 'visualLearning'
      },
      {
        id: 'text-based',
        label: 'Text-Based Communication',
        description: 'Written instructions and chat support',
        icon: <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />,
        value: 'textBased'
      },
      {
        id: 'slow-paced',
        label: 'Self-Paced Learning',
        description: 'Take your time with content',
        icon: <Clock className="w-5 h-5 sm:w-6 sm:h-6" />,
        value: 'slowPaced'
      }
    ]
  }
];

export default function AssessmentModal({ isOpen, onClose, onComplete }: AssessmentModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [isCompleting, setIsCompleting] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      modalRef.current.focus();
    }
  }, [isOpen, currentStep]);

  const currentQuestion = assessmentQuestions[currentStep];
  const isLastStep = currentStep === assessmentQuestions.length - 1;
  const canProceed = currentQuestion.required ? answers[currentQuestion.id] : true;

  const handleAnswer = (questionId: string, value: any) => {
    if (currentQuestion.type === 'multiple') {
      const currentAnswers = answers[questionId] || [];
      const newAnswers = currentAnswers.includes(value)
        ? currentAnswers.filter((a: any) => a !== value)
        : [...currentAnswers, value];
      setAnswers(prev => ({ ...prev, [questionId]: newAnswers }));
    } else {
      setAnswers(prev => ({ ...prev, [questionId]: value }));
    }
  };

  const handleNext = () => {
    if (isLastStep) {
      handleComplete();
    } else {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(0, prev - 1));
  };

  const handleComplete = async () => {
    setIsCompleting(true);
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Process answers and create results
    const results: AssessmentResults = {
      primaryGoal: answers['primary-goal'] || 'employment',
      experienceLevel: answers['experience-level'] || 'beginner',
      communicationPreferences: answers['communication-preferences'] || [],
      skillAreas: answers['skill-areas'] || [],
      accessibility: {
        signLanguage: (answers['accessibility-needs'] || []).includes('signLanguage'),
        visualLearning: (answers['accessibility-needs'] || []).includes('visualLearning'),
        textBased: (answers['accessibility-needs'] || []).includes('textBased'),
        slowPaced: (answers['accessibility-needs'] || []).includes('slowPaced')
      },
      personalizedPath: generatePersonalizedPath(answers)
    };
    
    onComplete(results);
  };

  const generatePersonalizedPath = (answers: Record<string, any>): string => {
    const goal = answers['primary-goal'];
    const level = answers['experience-level'];
    
    if (goal === 'employment' && level === 'beginner') {
      return 'entry-level-job-seeker';
    } else if (goal === 'employment' && level === 'advanced') {
      return 'senior-professional';
    } else if (goal === 'learning') {
      return 'skill-builder';
    } else if (goal === 'wellness') {
      return 'wellness-focused';
    } else {
      return 'communication-tools';
    }
  };

  const progressPercentage = ((currentStep + 1) / assessmentQuestions.length) * 100;

  if (!isOpen) return null;

  if (isCompleting) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full mx-4 text-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
            <CheckCircle className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
            Creating Your Personalized Experience
          </h3>
          <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">
            We're analyzing your responses to customize Deafine just for you...
          </p>
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start sm:items-center justify-center p-2 sm:p-4 z-50 overflow-y-auto">
      <div 
        ref={modalRef}
        tabIndex={-1}
        className="bg-white rounded-2xl sm:rounded-3xl max-w-4xl w-full my-2 sm:my-0 shadow-2xl min-h-[calc(100vh-16px)] sm:min-h-0 sm:max-h-[90vh] flex flex-col"
      >
        {/* Header - Fixed */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 sm:p-6 text-white rounded-t-2xl sm:rounded-t-3xl flex-shrink-0">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg sm:text-2xl font-bold">Personalization Assessment</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-full transition-colors touch-manipulation"
              aria-label="Close assessment"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
          
          {/* Progress bar */}
          <div className="mb-2">
            <div className="flex justify-between text-xs sm:text-sm opacity-90 mb-2">
              <span>Step {currentStep + 1} of {assessmentQuestions.length}</span>
              <span>{Math.round(progressPercentage)}% Complete</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2">
              <div 
                className="bg-white h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Question Content - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 sm:p-8">
            <div className="mb-6 sm:mb-8">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 leading-tight">
                {currentQuestion.title}
              </h3>
              {currentQuestion.description && (
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                  {currentQuestion.description}
                </p>
              )}
            </div>

            {/* Options */}
            <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
              {currentQuestion.type === 'single' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {currentQuestion.options.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleAnswer(currentQuestion.id, option.value)}
                      className={`p-4 sm:p-6 rounded-xl sm:rounded-2xl border-2 transition-all duration-200 text-left active:scale-95 touch-manipulation ${
                        answers[currentQuestion.id] === option.value
                          ? 'border-indigo-500 bg-indigo-50 ring-2 ring-indigo-200'
                          : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50 active:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-start space-x-3 sm:space-x-4">
                        {option.icon && (
                          <div className={`p-2 sm:p-3 rounded-lg sm:rounded-xl flex-shrink-0 ${
                            answers[currentQuestion.id] === option.value
                              ? 'bg-indigo-100 text-indigo-600'
                              : 'bg-gray-100 text-gray-600'
                          }`}>
                            {option.icon}
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">
                            {option.label}
                          </h4>
                          {option.description && (
                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                              {option.description}
                            </p>
                          )}
                        </div>
                        {answers[currentQuestion.id] === option.value && (
                          <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600 flex-shrink-0" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {currentQuestion.type === 'multiple' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {currentQuestion.options.map((option) => {
                    const isSelected = (answers[currentQuestion.id] || []).includes(option.value);
                    return (
                      <button
                        key={option.id}
                        onClick={() => handleAnswer(currentQuestion.id, option.value)}
                        className={`p-3 sm:p-4 rounded-lg sm:rounded-xl border-2 transition-all duration-200 text-left active:scale-95 touch-manipulation ${
                          isSelected
                            ? 'border-indigo-500 bg-indigo-50 ring-2 ring-indigo-200'
                            : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50 active:bg-gray-100'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          {option.icon && (
                            <div className={`p-2 rounded-lg flex-shrink-0 ${
                              isSelected
                                ? 'bg-indigo-100 text-indigo-600'
                                : 'bg-gray-100 text-gray-600'
                            }`}>
                              {option.icon}
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-gray-900 text-sm sm:text-base">
                              {option.label}
                            </h4>
                            {option.description && (
                              <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
                                {option.description}
                              </p>
                            )}
                          </div>
                          {isSelected && (
                            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-600 flex-shrink-0" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Navigation - Fixed */}
        <div className="flex-shrink-0 border-t bg-white rounded-b-2xl sm:rounded-b-3xl">
          <div className="p-4 sm:p-8">
            <div className="flex justify-between items-center">
              <button
                onClick={handlePrevious}
                disabled={currentStep === 0}
                className={`flex items-center space-x-2 px-4 py-2 sm:px-6 sm:py-3 rounded-lg sm:rounded-xl font-medium transition-all duration-200 touch-manipulation ${
                  currentStep === 0
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100 active:bg-gray-200'
                }`}
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-sm sm:text-base">Previous</span>
              </button>

              <div className="flex space-x-1 sm:space-x-2">
                {assessmentQuestions.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-all duration-200 ${
                      index === currentStep
                        ? 'bg-indigo-600 w-4 sm:w-6'
                        : index < currentStep
                        ? 'bg-indigo-300'
                        : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                disabled={!canProceed}
                className={`flex items-center space-x-2 px-4 py-2 sm:px-6 sm:py-3 rounded-lg sm:rounded-xl font-medium transition-all duration-200 touch-manipulation ${
                  canProceed
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl active:scale-95'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <span className="text-sm sm:text-base">{isLastStep ? 'Complete Assessment' : 'Next'}</span>
                {isLastStep ? (
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : (
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Footer help text */}
          <div className="bg-gray-50 px-4 py-3 sm:px-8 sm:py-4 border-t rounded-b-2xl sm:rounded-b-3xl">
            <p className="text-xs sm:text-sm text-gray-600 text-center leading-relaxed">
              💡 This assessment takes about 2 minutes and helps us personalize your Deafine Experience.
              You can always change your preferences later in settings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
