"use client"

import { useState, useEffect, useRef } from "react"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  PhoneOff,
  Star,
  ChevronLeft,
  Clock,
  User,
  Activity,
  Send,
  CheckCircle,
  AlertCircle,
  FileText,
  Plus,
  Calendar,
  Loader2,
  Paperclip,
  ArrowUp,
  ArrowRight,
  Monitor,
  MessageSquare,
  FlaskConical,
  ClipboardList,
  X,
  Signal,
  Radio,
  Stethoscope,
  Check,
  MoreHorizontal,
  Pill,
  History,
  Zap,
  ChevronUp,
} from "lucide-react"
import Image from "next/image"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

type ViewType = "triage" | "quiz" | "scheduling" | "consultation"

interface AppointmentData {
  symptom?: string
  description?: string
  doctor?: string
  date?: string
  time?: string
  quizAnswers?: string[]
}

interface Doctor {
  id: string
  name: string
  specialty: string
  experience: string
  rating: number
  reviews: number
  available: boolean
  avatar: string
  bio: string
}

interface QuizQuestion {
  id: string
  question: string
  options: string[]
}

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>("triage")
  const [appointmentData, setAppointmentData] = useState<AppointmentData>({})

  // Triage State
  const [selectedSymptom, setSelectedSymptom] = useState<string | null>(null)
  const [description, setDescription] = useState("")
  const [moderatorStatus, setModeratorStatus] = useState<
    "idle" | "loading" | "approved"
  >("idle")

  // Quiz State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [quizAnswers, setQuizAnswers] = useState<string[]>([])

  // Scheduling State
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null)
  const [selectedDay, setSelectedDay] = useState(0)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)

  // Consultation State
  const [isMuted, setIsMuted] = useState(false)
  const [isCameraOn, setIsCameraOn] = useState(true)
  const [timerMinutes, setTimerMinutes] = useState(60)
  const [timerSeconds, setTimerSeconds] = useState(0)
  const [clinicalNotes, setClinicalNotes] = useState<string[]>([])
  const [showMedicalAnalysisModal, setShowMedicalAnalysisModal] =
    useState(false)

  // Rating Modal State
  const [showRatingModal, setShowRatingModal] = useState(false)
  const [doctorRating, setDoctorRating] = useState(0)
  const [platformRating, setPlatformRating] = useState(0)

  // Medical Analysis Modal State
  const [selectedAnalyses, setSelectedAnalyses] = useState<string[]>([])
  const [analysisUrgency, setAnalysisUrgency] = useState<
    "normal" | "urgent" | "critical"
  >("normal")

  // Timer countdown effect
  useEffect(() => {
    if (currentView === "consultation") {
      const interval = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev === 0) {
            if (timerMinutes === 0) {
              return 0
            }
            setTimerMinutes((m) => m - 1)
            return 59
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [currentView, timerMinutes])

  // Clinical notes typewriter effect
  useEffect(() => {
    if (currentView === "consultation") {
      const notes = [
        { time: 2000, text: "[02:15] AI: Recording initial symptoms..." },
        {
          time: 5000,
          text: "[04:45] AI: Analyzing recurring fever patterns",
        },
        {
          time: 8000,
          text: "[07:20] AI: Suggesting clinical lab orders",
        },
        {
          time: 12000,
          text: "[10:30] AI: Preliminary diagnosis: Mild respiratory infection",
        },
        {
          time: 16000,
          text: "[14:00] AI: Recommending rest and steady hydration",
        },
      ]

      notes.forEach(({ time, text }) => {
        setTimeout(() => {
          setClinicalNotes((prev) => [...prev, text])
        }, time)
      })
    } else {
      setClinicalNotes([])
    }
  }, [currentView])

  const symptoms = [
    { id: "stomach", emoji: "1F922", label: "Upset Stomach" },
    { id: "headache", emoji: "1F915", label: "Severe Headache" },
    { id: "fever", emoji: "1F975", label: "High Fever" },
    { id: "cough", emoji: "1F637", label: "Persistent Dry Cough" },
  ]

  const days = [
    { label: "Mon", date: "10" },
    { label: "Tue", date: "11" },
    { label: "Wed", date: "12" },
    { label: "Thu", date: "13" },
    { label: "Fri", date: "14" },
    { label: "Sat", date: "15" },
  ]

  const timeSlots = [
    "09:00 AM - 10:00 AM",
    "10:30 AM - 11:30 AM",
    "11:30 AM - 12:30 PM",
    "02:00 PM - 03:00 PM",
    "04:00 PM - 05:00 PM",
    "05:30 PM - 06:30 PM",
  ]

  const quizData: Record<string, QuizQuestion[]> = {
    stomach: [
      {
        id: "duration",
        question: "How long have you had stomach discomfort?",
        options: [
          "Less than 24 hours",
          "1 to 3 days",
          "4 to 7 days",
          "More than a week",
        ],
      },
      {
        id: "nausea",
        question: "Have you experienced nausea or vomiting?",
        options: [
          "No",
          "Nausea only",
          "Occasional vomiting",
          "Frequent vomiting",
        ],
      },
      {
        id: "diarrhea",
        question: "Are you experiencing diarrhea?",
        options: ["No", "Mild", "Moderate", "Severe"],
      },
      {
        id: "food",
        question: "Did you eat anything unusual recently?",
        options: [
          "No",
          "Street food",
          "Raw foods",
          "Not sure",
        ],
      },
    ],
    headache: [
      {
        id: "type",
        question: "How would you describe your headache?",
        options: ["Throbbing", "Pressing", "Sharp", "Constant"],
      },
      {
        id: "location",
        question: "Where do you feel the pain most?",
        options: ["Forehead", "Temples", "Back of neck", "Entire head"],
      },
      {
        id: "sensitivity",
        question: "Are you sensitive to light or noise?",
        options: ["None", "Light only", "Noise only", "Both"],
      },
      {
        id: "intensity",
        question: "How intense is the pain? (1-10)",
        options: [
          "1-3 Mild",
          "4-6 Moderate",
          "7-8 Severe",
          "9-10 Unbearable",
        ],
      },
      {
        id: "medication",
        question: "Have you taken any medication?",
        options: ["None", "Acetaminophen", "Ibuprofen", "Other pain reliever"],
      },
    ],
    fever: [
      {
        id: "temperature",
        question: "What's your approximate temperature?",
        options: ["37.5°C - 38°C", "38°C - 39°C", "39°C - 40°C", "Above 40°C"],
      },
      {
        id: "duration",
        question: "How long have you had a fever?",
        options: ["Less than 24h", "1-2 days", "3-5 days", "More than 5 days"],
      },
      {
        id: "chills",
        question: "Have you had chills or sweating?",
        options: ["None", "Chills only", "Sweating only", "Both"],
      },
      {
        id: "symptoms",
        question: "What other symptoms do you have?",
        options: ["None", "Sore throat", "Cough", "Body aches"],
      },
    ],
    cough: [
      {
        id: "type",
        question: "What type of cough do you have?",
        options: [
          "Dry",
          "With clear phlegm",
          "With yellow phlegm",
          "With blood",
        ],
      },
      {
        id: "duration",
        question: "How long have you been coughing?",
        options: [
          "Less than 1 week",
          "1-2 weeks",
          "2-4 weeks",
          "More than a month",
        ],
      },
      {
        id: "breathing",
        question: "Are you having trouble breathing?",
        options: ["No", "Mild", "Moderate", "Severe"],
      },
      {
        id: "throat",
        question: "Do you have a sore throat or fever?",
        options: ["None", "Sore throat only", "Fever only", "Both"],
      },
    ],
  }

  const doctors: Doctor[] = [
    {
      id: "mendoza",
      name: "Dr. Alejandro Mendoza",
      specialty: "General Practitioner",
      experience: "12 years of experience",
      rating: 4.9,
      reviews: 234,
      available: true,
      avatar: "AM",
      bio: "Specialist in general medicine and preventive telehealth.",
    },
    {
      id: "lopez",
      name: "Dr. Carmen López",
      specialty: "Gastroenterologist",
      experience: "10 years of experience",
      rating: 4.8,
      reviews: 189,
      available: true,
      avatar: "CL",
      bio: "Expert in digestive disorders and clinical nutrition.",
    },
    {
      id: "silva",
      name: "Dr. Roberto Silva",
      specialty: "Internist",
      experience: "15 years of experience",
      rating: 4.7,
      reviews: 312,
      available: false,
      avatar: "RS",
      bio: "Diagnosis and treatment of complex internal medicine conditions.",
    },
    {
      id: "garcia",
      name: "Dr. Ana García",
      specialty: "Neurologist",
      experience: "8 years of experience",
      rating: 4.9,
      reviews: 156,
      available: true,
      avatar: "AG",
      bio: "Treatment of headaches, migraines, and neurological disorders.",
    },
  ]

  const handleSymptomClick = (symptomId: string) => {
    setSelectedSymptom(symptomId)
    setCurrentQuestionIndex(0)
    setQuizAnswers([])
    setAppointmentData((prev) => ({ ...prev, symptom: symptomId }))
    setCurrentView("quiz")
  }

  const handleQuizAnswer = (answer: string) => {
    const newAnswers = [...quizAnswers, answer]
    setQuizAnswers(newAnswers)

    if (!selectedSymptom) return

    const questions = quizData[selectedSymptom]
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
    } else {
      setAppointmentData((prev) => ({ ...prev, quizAnswers: newAnswers }))
      setSelectedDoctor(null)
      setSelectedTime(null)
      setCurrentView("scheduling")
    }
  }

  const handleQuizBack = () => {
    setCurrentView("triage")
    setCurrentQuestionIndex(0)
    setQuizAnswers([])
  }

  const handleModeratorSubmit = () => {
    setModeratorStatus("loading")
    setAppointmentData((prev) => ({ ...prev, description }))
    setTimeout(() => {
      setModeratorStatus("approved")
    }, 2500)
  }

  const handleConfirmScheduling = () => {
    if (!selectedTime || !selectedDoctor) return

    const doctor = doctors.find((d) => d.id === selectedDoctor)

    setAppointmentData((prev) => ({
      ...prev,
      doctor: doctor?.name,
      date: `${days[selectedDay].label} ${days[selectedDay].date}`,
      time: selectedTime,
    }))
    setCurrentView("consultation")
  }

  const handleEndCall = () => {
    setShowRatingModal(true)
  }

  const handleSubmitRating = () => {
    alert("Session saved successfully!")
    setShowRatingModal(false)
    setCurrentView("triage")
    setSelectedSymptom(null)
    setDescription("")
    setModeratorStatus("idle")
    setCurrentQuestionIndex(0)
    setQuizAnswers([])
    setSelectedDoctor(null)
    setSelectedTime(null)
    setDoctorRating(0)
    setPlatformRating(0)
    setAppointmentData({})
    setTimerMinutes(60)
    setTimerSeconds(0)
    setSelectedAnalyses([])
    setAnalysisUrgency("normal")
  }

  const addExtraTime = () => {
    setTimerMinutes((prev) => prev + 15)
  }

  // Star Rating Component
  const StarRating = ({
    rating,
    setRating,
    label,
  }: {
    rating: number
    setRating: (r: number) => void
    label: string
  }) => (
    <div className="w-full">
      <p className="mb-2 text-sm text-muted-foreground">{label}</p>
      <div className="flex justify-center gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => setRating(star)}
            className="transition-all duration-200 active:scale-110"
          >
            <Star
              size={32}
              className={`transition-colors ${
                star <= rating
                  ? "fill-chart-2 text-chart-2"
                  : "text-muted-foreground"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  )

  return (
    <>
      {currentView === "triage" && (
        <TriageView
          symptoms={symptoms}
          selectedSymptom={selectedSymptom}
          description={description}
          setDescription={setDescription}
          moderatorStatus={moderatorStatus}
          onSymptomClick={handleSymptomClick}
          onModeratorSubmit={handleModeratorSubmit}
          onSchedule={() => {
            setSelectedDoctor(null)
            setSelectedTime(null)
            setCurrentView("scheduling")
          }}
        />
      )}

      {currentView === "quiz" && selectedSymptom && (
        <QuizView
          symptomLabel={
            symptoms.find((s) => s.id === selectedSymptom)?.label ?? ""
          }
          questions={quizData[selectedSymptom]}
          currentIndex={currentQuestionIndex}
          onAnswer={handleQuizAnswer}
          onBack={handleQuizBack}
        />
      )}

      {currentView === "scheduling" && (
        <SchedulingView
          doctors={doctors}
          days={days}
          timeSlots={timeSlots}
          selectedDoctor={selectedDoctor}
          onSelectDoctor={setSelectedDoctor}
          selectedDay={selectedDay}
          setSelectedDay={setSelectedDay}
          selectedTime={selectedTime}
          setSelectedTime={setSelectedTime}
          onBack={() => {
            if (selectedSymptom && quizAnswers.length > 0) {
              setCurrentView("quiz")
              setCurrentQuestionIndex(quizData[selectedSymptom].length - 1)
            } else {
              setCurrentView("triage")
            }
          }}
          onConfirm={handleConfirmScheduling}
        />
      )}

      {currentView === "consultation" && (
        <ConsultationView
          isMuted={isMuted}
          isCameraOn={isCameraOn}
          timerMinutes={timerMinutes}
          timerSeconds={timerSeconds}
          clinicalNotes={clinicalNotes}
          appointmentData={appointmentData}
          onToggleMute={() => setIsMuted(!isMuted)}
          onToggleCamera={() => setIsCameraOn(!isCameraOn)}
          onAddTime={addExtraTime}
          onEndCall={handleEndCall}
          onRequestAnalysis={() => setShowMedicalAnalysisModal(true)}
        />
      )}

      {/* Rating Modal */}
      {showRatingModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/80 p-6 backdrop-blur-lg">
          <div className="w-full max-w-[340px] rounded-3xl border border-border bg-card p-6 shadow-2xl">
            <div className="mb-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <h2 className="mb-2 text-xl font-semibold text-foreground">
                Appointment Completed
              </h2>
              <p className="text-sm text-muted-foreground">
                To keep our community safe, a rating is required before you can
                continue.
              </p>
            </div>

            <div className="mb-6 space-y-6">
              <StarRating
                rating={doctorRating}
                setRating={setDoctorRating}
                label="Rate your doctor's care"
              />
              <StarRating
                rating={platformRating}
                setRating={setPlatformRating}
                label="Rate the platform"
              />
            </div>

            <button
              onClick={handleSubmitRating}
              disabled={doctorRating === 0 || platformRating === 0}
              className={`w-full rounded-2xl py-4 text-base font-semibold transition-all ${
                doctorRating > 0 && platformRating > 0
                  ? "bg-primary text-primary-foreground active:scale-[0.98]"
                  : "cursor-not-allowed bg-muted text-muted-foreground"
              }`}
            >
              Submit & Save Notes
            </button>
          </div>
        </div>
      )}

      {/* Medical Analysis — bottom sheet dentro del phone frame */}
      {showMedicalAnalysisModal && (
        <div
          className="absolute inset-0 z-50 flex items-end bg-black/40 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowMedicalAnalysisModal(false)
          }}
        >
          <div className="w-full animate-in overflow-hidden rounded-t-3xl border-x border-t border-border bg-card shadow-2xl duration-300 slide-in-from-bottom-4">
            {/* Drag handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="h-1 w-10 rounded-full bg-border" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-5 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
                  <FlaskConical className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-foreground">
                    Order Lab Tests
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Select the tests you need
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowMedicalAnalysisModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-secondary transition-colors hover:bg-muted"
              >
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>

            {/* Urgency selector */}
            <div className="px-5 pt-3 pb-2">
              <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Urgency Level
              </p>
              <div className="flex gap-2">
                {(
                  [
                    {
                      id: "normal",
                      label: "Normal",
                      activeClass:
                        "bg-primary/10 text-primary ring-2 ring-primary/30",
                    },
                    {
                      id: "urgent",
                      label: "Urgent",
                      activeClass:
                        "bg-amber-100 text-amber-700 ring-2 ring-amber-300/50",
                    },
                    {
                      id: "critical",
                      label: "Critical",
                      activeClass:
                        "bg-red-100 text-red-600 ring-2 ring-red-300/50",
                    },
                  ] as const
                ).map((u) => (
                  <button
                    key={u.id}
                    onClick={() => setAnalysisUrgency(u.id)}
                    className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold transition-all ${
                      analysisUrgency === u.id
                        ? u.activeClass
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {u.id === "critical" && <Zap className="h-3 w-3" />}
                    {u.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Analysis categories — scrollable */}
            <div className="max-h-56 overflow-y-auto px-5 pb-2">
              {(
                [
                  {
                    id: "lab",
                    label: "Laboratory",
                    Icon: FlaskConical,
                    items: [
                      { id: "bhc", label: "Complete Blood Count (CBC)" },
                      { id: "qs7", label: "Basic Metabolic Panel" },
                      { id: "lipidos", label: "Lipid Panel" },
                      { id: "hepatico", label: "Liver Function Panel" },
                      { id: "ego", label: "Urinalysis" },
                      { id: "cultivo", label: "Urine Culture" },
                      { id: "covid", label: "COVID-19 PCR Test" },
                    ],
                  },
                  {
                    id: "imagen",
                    label: "Diagnostic Imaging",
                    Icon: Monitor,
                    items: [
                      { id: "rx-torax", label: "Chest X-Ray" },
                      { id: "eco-abd", label: "Abdominal Ultrasound" },
                      { id: "tac", label: "CT Scan" },
                      { id: "rm", label: "MRI Scan" },
                    ],
                  },
                  {
                    id: "especializado",
                    label: "Specialized Studies",
                    Icon: Activity,
                    items: [
                      { id: "ecg", label: "Electrocardiogram (ECG)" },
                      { id: "espiro", label: "Spirometry" },
                      { id: "holter", label: "24-Hour Holter Monitor" },
                    ],
                  },
                ] as const
              ).map((cat) => (
                <div key={cat.id} className="mb-4">
                  <div className="mb-2 flex items-center gap-2">
                    <cat.Icon className="h-3.5 w-3.5 text-primary" />
                    <span className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                      {cat.label}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {cat.items.map((item) => {
                      const isSelected = selectedAnalyses.includes(item.id)
                      return (
                        <button
                          key={item.id}
                          onClick={() =>
                            setSelectedAnalyses((prev) =>
                              isSelected
                                ? prev.filter((id) => id !== item.id)
                                : [...prev, item.id]
                            )
                          }
                          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 transition-all ${
                            isSelected
                              ? "border border-primary/30 bg-primary/10"
                              : "border border-transparent bg-secondary/60"
                          }`}
                        >
                          <div
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all ${
                              isSelected
                                ? "border-primary bg-primary"
                                : "border-border bg-card"
                            }`}
                          >
                            {isSelected && (
                              <Check className="h-3 w-3 text-white" />
                            )}
                          </div>
                          <span
                            className={`text-sm leading-tight ${
                              isSelected
                                ? "font-medium text-foreground"
                                : "text-muted-foreground"
                            }`}
                          >
                            {item.label}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t border-border p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {selectedAnalyses.length}
                  </span>{" "}
                  {selectedAnalyses.length === 1
                    ? "test selected"
                    : "tests selected"}
                </span>
                {selectedAnalyses.length > 0 && (
                  <button
                    onClick={() => setSelectedAnalyses([])}
                    className="text-xs font-medium text-destructive"
                  >
                    Clear all
                  </button>
                )}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowMedicalAnalysisModal(false)}
                  className="flex-1 rounded-xl bg-secondary py-3 text-sm font-medium text-foreground transition-transform active:scale-[0.98]"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (selectedAnalyses.length === 0) return
                    alert(
                      `Order for ${selectedAnalyses.length} test${selectedAnalyses.length === 1 ? "" : "s"} sent to the patient successfully.`
                    )
                    setShowMedicalAnalysisModal(false)
                    setSelectedAnalyses([])
                    setAnalysisUrgency("normal")
                  }}
                  disabled={selectedAnalyses.length === 0}
                  className={`flex-1 rounded-xl py-3 text-sm font-semibold transition-all ${
                    selectedAnalyses.length > 0
                      ? "bg-primary text-primary-foreground active:scale-[0.98]"
                      : "cursor-not-allowed bg-secondary text-muted-foreground"
                  }`}
                >
                  Send Order
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

// Quiz View Component
function QuizView({
  symptomLabel,
  questions,
  currentIndex,
  onAnswer,
  onBack,
}: {
  symptomLabel: string
  questions: QuizQuestion[]
  currentIndex: number
  onAnswer: (answer: string) => void
  onBack: () => void
}) {
  const [localSelected, setLocalSelected] = useState<string | null>(null)
  const currentQuestion = questions[currentIndex]
  const isLastQuestion = currentIndex === questions.length - 1
  const progress = ((currentIndex + 1) / questions.length) * 100

  const handleContinue = () => {
    if (!localSelected) return
    onAnswer(localSelected)
    setLocalSelected(null)
  }

  return (
    <div className="flex flex-1 flex-col bg-background">
      {/* Header */}
      <div className="bg-background px-5 pt-10 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary transition-transform active:scale-95"
          >
            <ChevronLeft className="h-5 w-5 text-foreground" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-foreground">
              Symptom Assessment
            </h1>
            <p className="text-xs text-muted-foreground">{symptomLabel}</p>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-5 pb-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground">
            Question {currentIndex + 1} of {questions.length}
          </span>
          <span className="text-xs font-medium text-primary">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="flex-1 overflow-y-auto px-5 pb-32">
        <div
          key={currentIndex}
          className="animate-in duration-300 fade-in slide-in-from-right-4"
        >
          <div className="mb-6 rounded-2xl border border-border bg-card p-5">
            <p className="text-base leading-relaxed font-semibold text-foreground">
              {currentQuestion.question}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {currentQuestion.options.map((option) => (
              <button
                key={option}
                onClick={() => setLocalSelected(option)}
                className={`rounded-2xl border-2 p-4 text-left transition-all ${
                  localSelected === option
                    ? "scale-[1.02] border-primary bg-primary/10 text-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-ring/50"
                }`}
              >
                <p className="text-sm leading-tight font-medium">{option}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Sticky Action */}
      <div className="absolute right-0 bottom-0 left-0 bg-linear-to-t from-background via-background to-transparent p-5">
        <button
          onClick={handleContinue}
          disabled={!localSelected}
          className={`flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-base font-semibold transition-all ${
            localSelected
              ? "bg-primary text-primary-foreground active:scale-[0.98]"
              : "cursor-not-allowed bg-secondary text-muted-foreground"
          }`}
        >
          {isLastQuestion ? "See results" : "Continue"}
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}

// Triage View Component
function TriageView({
  symptoms,
  selectedSymptom,
  description,
  setDescription,
  moderatorStatus,
  onSymptomClick,
  onModeratorSubmit,
  onSchedule,
}: {
  symptoms: { id: string; emoji: string; label: string }[]
  selectedSymptom: string | null
  description: string
  setDescription: (d: string) => void
  moderatorStatus: "idle" | "loading" | "approved"
  onSymptomClick: (id: string) => void
  onModeratorSubmit: () => void
  onSchedule: () => void
}) {
  const [isRecording, setIsRecording] = useState(false)
  const descriptionRef = useRef<HTMLTextAreaElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  return (
    <div className="flex-1 overflow-y-auto bg-white">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white px-5 pt-5 pb-4 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex gap-2">
              <Image
                src="/logo.png"
                alt="MediConnect"
                width={100}
                height={100}
                className="h-14 w-14 rounded-full"
              />
              <div>
                <h1 className="flex items-center gap-2 text-xl font-bold text-foreground">
                  MediConnect
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-primary"></span>
                  </span>
                </h1>
                <p className="text-xs font-medium text-primary">Online</p>
              </div>
            </div>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
            <Avatar size="sm">
              <AvatarImage src="/star.png" />
              <AvatarFallback>
                <User className="h-5 w-5 text-muted-foreground" />
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>

      <div className="px-5 pb-8">
        <p className="mb-6 text-sm text-muted-foreground">
          Tell us how you&apos;re feeling today so we can match you with the
          right specialist.
        </p>

        {/* Section 1: Algorithm Symptoms */}
        <div className="mb-6">
          <h2 className="mb-3 flex items-center gap-2 text-base font-semibold text-foreground">
            <Activity className="h-4 w-4 text-primary" />
            Common Symptoms
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {symptoms.map((symptom) => (
              <button
                key={symptom.id}
                onClick={() => onSymptomClick(symptom.id)}
                className={`rounded-2xl border-2 p-4 transition-all ${
                  selectedSymptom === symptom.id
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-ring/50"
                }`}
              >
                <div className="mb-2 text-3xl">
                  {String.fromCodePoint(parseInt(symptom.emoji, 16))}
                </div>
                <p className="text-xs leading-tight font-medium">
                  {symptom.label}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Section 2: Free Description */}
        <div className="mb-6">
          <h2 className="mb-3 flex items-center gap-2 text-base font-semibold text-foreground">
            <FileText className="h-4 w-4 text-primary" />
            Free-Text Description
          </h2>

          {/* AI-style input container */}
          <div className="group relative rounded-2xl border-2 border-border bg-card transition-colors focus-within:border-primary">
            <textarea
              ref={descriptionRef}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value)
                const el = e.target
                el.style.height = "auto"
                el.style.height = `${Math.min(el.scrollHeight, 240)}px`
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                  e.preventDefault()
                  if (description.trim() && moderatorStatus !== "loading") {
                    onModeratorSubmit()
                  }
                }
              }}
              placeholder="Describe your symptoms in your own words..."
              rows={3}
              className="w-full resize-none rounded-2xl bg-transparent px-4 pt-4 pb-14 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              style={{
                minHeight: "96px",
                maxHeight: "240px",
                overflowY: "auto",
              }}
            />

            {/* Bottom toolbar */}
            <div className="absolute right-0 bottom-0 left-0 flex items-center justify-between px-3 pb-3">
              <div className="flex items-center gap-1">
                {/* File upload */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,.pdf,.doc,.docx"
                  className="hidden"
                  onChange={() => {}}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  title="Attach file"
                >
                  <Paperclip className="h-4 w-4" />
                </button>

                {/* Audio record */}
                <button
                  type="button"
                  onClick={() => setIsRecording((v) => !v)}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                    isRecording
                      ? "bg-red-100 text-red-500 hover:bg-red-200"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                  title={isRecording ? "Stop recording" : "Record audio"}
                >
                  {isRecording ? (
                    <span className="relative flex h-4 w-4 items-center justify-center">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-60" />
                      <Mic className="relative h-4 w-4" />
                    </span>
                  ) : (
                    <Mic className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Send button */}
              <button
                type="button"
                onClick={onModeratorSubmit}
                disabled={!description.trim() || moderatorStatus === "loading"}
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition-all ${
                  description.trim() && moderatorStatus !== "loading"
                    ? "bg-primary text-primary-foreground hover:bg-primary/90 active:scale-95"
                    : "cursor-not-allowed bg-secondary text-muted-foreground"
                }`}
                title="Send to moderator (⌘ + Enter)"
              >
                {moderatorStatus === "loading" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <ArrowUp className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <p className="mt-2 text-center text-xs text-muted-foreground">
            ⌘ + Enter to send · Supports images and PDFs
          </p>
        </div>

        {/* Moderator Status Card */}
        {moderatorStatus === "loading" && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-6">
            <Loader2 className="mb-4 h-12 w-12 animate-spin text-primary" />
            <p className="text-center text-sm text-muted-foreground">
              A licensed clinician is reviewing your description...
            </p>
            <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full animate-pulse rounded-full bg-primary"
                style={{ width: "60%" }}
              />
            </div>
          </div>
        )}

        {moderatorStatus === "approved" && (
          <div className="animate-in rounded-2xl border border-primary/30 bg-linear-to-r from-primary/10 to-accent/20 p-4 duration-500 fade-in slide-in-from-bottom-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/20">
                <CheckCircle className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="mb-1 text-sm font-semibold text-primary">
                  Case Approved!
                </h3>
                <p className="mb-3 text-xs text-muted-foreground">
                  Successfully matched with a specialist.
                </p>
                <button
                  onClick={onSchedule}
                  className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition-transform active:scale-[0.98]"
                >
                  Book Appointment Now
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// Scheduling View Component
function SchedulingView({
  doctors,
  days,
  timeSlots,
  selectedDoctor,
  onSelectDoctor,
  selectedDay,
  setSelectedDay,
  selectedTime,
  setSelectedTime,
  onBack,
  onConfirm,
}: {
  doctors: Doctor[]
  days: { label: string; date: string }[]
  timeSlots: string[]
  selectedDoctor: string | null
  onSelectDoctor: (id: string) => void
  selectedDay: number
  setSelectedDay: (d: number) => void
  selectedTime: string | null
  setSelectedTime: (t: string | null) => void
  onBack: () => void
  onConfirm: () => void
}) {
  const [schedulingStep, setSchedulingStep] = useState<"doctor" | "time">(
    "doctor"
  )

  const selectedDoctorData = doctors.find((d) => d.id === selectedDoctor)

  const handleBack = () => {
    if (schedulingStep === "time") {
      setSchedulingStep("doctor")
      setSelectedTime(null)
    } else {
      onBack()
    }
  }

  return (
    <div className="flex flex-1 flex-col bg-background">
      {/* Header */}
      <div className="bg-background px-5 pt-10 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={handleBack}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary transition-transform active:scale-95"
          >
            <ChevronLeft className="h-5 w-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-foreground">
              {schedulingStep === "doctor"
                ? "Choose your specialist"
                : "Availability"}
            </h1>
            <p className="text-xs text-muted-foreground">
              {schedulingStep === "doctor" ? "Step 1 of 2" : "Step 2 of 2"}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 pb-32">
        {schedulingStep === "doctor" ? (
          <div
            key="doctor-step"
            className="animate-in duration-300 fade-in slide-in-from-right-4"
          >
            <p className="mb-4 text-sm text-muted-foreground">
              Select the doctor who best fits your case.
            </p>

            <div className="space-y-3">
              {doctors.map((doctor) => (
                <button
                  key={doctor.id}
                  onClick={() => doctor.available && onSelectDoctor(doctor.id)}
                  disabled={!doctor.available}
                  className={`w-full rounded-2xl border-2 p-4 text-left transition-all ${
                    !doctor.available
                      ? "cursor-not-allowed border-border bg-muted/50 opacity-60"
                      : selectedDoctor === doctor.id
                        ? "scale-[1.02] border-primary bg-primary/10"
                        : "border-border bg-card hover:border-ring/50"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                        selectedDoctor === doctor.id
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground"
                      }`}
                    >
                      {doctor.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="text-base font-semibold text-foreground">
                          {doctor.name}
                        </h2>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
                            doctor.available
                              ? "bg-primary/10 text-primary"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {doctor.available ? "Available" : "Unavailable"}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {doctor.specialty}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {doctor.experience}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <Star className="h-4 w-4 fill-chart-2 text-chart-2" />
                        <span className="text-xs font-medium text-chart-2">
                          {doctor.rating}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          ({doctor.reviews} visits)
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div
            key="time-step"
            className="animate-in duration-300 fade-in slide-in-from-right-4"
          >
            {/* Selected Doctor Summary */}
            {selectedDoctorData && (
              <div className="mb-4 rounded-2xl border border-border bg-card p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {selectedDoctorData.avatar}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-base font-semibold text-foreground">
                      {selectedDoctorData.name}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {selectedDoctorData.specialty}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <Star className="h-4 w-4 fill-chart-2 text-chart-2" />
                      <span className="text-xs font-medium text-chart-2">
                        {selectedDoctorData.rating}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Multi-Doctor Banner */}
            <div className="mb-4 flex items-center gap-3 rounded-xl border border-border bg-accent/50 p-3">
              <AlertCircle className="h-5 w-5 shrink-0 text-chart-2" />
              <p className="text-xs leading-relaxed text-accent-foreground">
                <strong>Multi-Doctor Plan Active:</strong> Shared consultation
                panel (Premium add-on)
              </p>
            </div>

            {/* Days Selection */}
            <div className="mb-4">
              <h3 className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                Select a day
              </h3>
              <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
                {days.map((day, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedDay(index)}
                    className={`w-16 shrink-0 rounded-xl border-2 py-3 transition-all ${
                      selectedDay === index
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-muted-foreground"
                    }`}
                  >
                    <p className="text-xs opacity-70">{day.label}</p>
                    <p className="text-lg font-bold">{day.date}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slots */}
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                Available times
              </h3>
              <div className="space-y-2">
                {timeSlots.map((time, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedTime(time)}
                    className={`flex w-full items-center justify-between rounded-xl border-2 px-4 py-4 transition-all ${
                      selectedTime === time
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-card text-muted-foreground hover:border-ring/50"
                    }`}
                  >
                    <span className="font-medium">{time}</span>
                    {selectedTime === time && (
                      <CheckCircle className="h-5 w-5 text-primary" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Sticky Action */}
      <div className="absolute right-0 bottom-0 left-0 bg-linear-to-t from-background via-background to-transparent p-5">
        {schedulingStep === "doctor" ? (
          <button
            onClick={() => setSchedulingStep("time")}
            disabled={!selectedDoctor}
            className={`w-full rounded-2xl py-4 text-base font-semibold transition-all ${
              selectedDoctor
                ? "bg-primary text-primary-foreground active:scale-[0.98]"
                : "cursor-not-allowed bg-secondary text-muted-foreground"
            }`}
          >
            Continue
          </button>
        ) : (
          <button
            onClick={onConfirm}
            disabled={!selectedTime}
            className={`w-full rounded-2xl py-4 text-base font-semibold transition-all ${
              selectedTime
                ? "bg-primary text-primary-foreground active:scale-[0.98]"
                : "cursor-not-allowed bg-secondary text-muted-foreground"
            }`}
          >
            Confirm & Join Consultation
          </button>
        )}
      </div>
    </div>
  )
}

// Consultation View Component
function ConsultationView({
  isMuted,
  isCameraOn,
  timerMinutes,
  timerSeconds,
  clinicalNotes,
  appointmentData,
  onToggleMute,
  onToggleCamera,
  onAddTime,
  onEndCall,
  onRequestAnalysis,
}: {
  isMuted: boolean
  isCameraOn: boolean
  timerMinutes: number
  timerSeconds: number
  clinicalNotes: string[]
  appointmentData: AppointmentData
  onToggleMute: () => void
  onToggleCamera: () => void
  onAddTime: () => void
  onEndCall: () => void
  onRequestAnalysis: () => void
}) {
  const [isActionsOpen, setIsActionsOpen] = useState(false)

  const formatTime = (mins: number, secs: number) => {
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const patientName = "Luis Gonzalez"
  const caseId = "MC-2847"

  return (
    <div className="flex flex-1 flex-col">
      {/* ── Video Area ── */}
      <div className="relative h-[48%] overflow-hidden bg-linear-to-br from-slate-900 via-slate-800 to-slate-900">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/3 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        {/* Patient avatar */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center gap-2">
            <div className="relative h-[88px] w-[88px] overflow-hidden rounded-full shadow-2xl ring-4 ring-white/20">
              <Image
                src="/me.png"
                alt={patientName}
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="text-center">
              <p className="text-sm font-bold text-white drop-shadow">
                {patientName}
              </p>
              <p className="text-[11px] text-white/50">
                Patient · Case #{caseId}
              </p>
            </div>
          </div>
        </div>

        {/* Top bar */}
        <div className="absolute top-0 right-0 left-0 flex items-start justify-between px-3 pt-2">
          {/* Left: doctor badge + timer */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5 rounded-full bg-primary/80 px-2.5 py-1 backdrop-blur-sm">
              <Stethoscope className="h-3 w-3 text-white" />
              <span className="text-[10px] font-bold tracking-wider text-white uppercase">
                Doctor View
              </span>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 backdrop-blur-sm">
              <Clock className="h-3 w-3 text-white/80" />
              <span className="font-mono text-xs font-bold text-white">
                {formatTime(timerMinutes, timerSeconds)}
              </span>
              <button
                onClick={onAddTime}
                className="ml-0.5 flex items-center gap-0.5 rounded-full bg-primary/70 px-1.5 py-0.5 transition-transform active:scale-95"
              >
                <Plus className="h-2.5 w-2.5 text-white" />
                <span className="text-[9px] font-semibold text-white">
                  +15m
                </span>
              </button>
            </div>
          </div>

          {/* Right: LIVE + signal */}
          <div className="flex flex-col items-end gap-1.5">
            <div className="flex items-center gap-1.5 rounded-full bg-red-500/80 px-2.5 py-1 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              <span className="text-[10px] font-bold tracking-wider text-white uppercase">
                LIVE
              </span>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 backdrop-blur-sm">
              <Signal className="h-3 w-3 text-emerald-400" />
              <span className="text-[10px] font-semibold text-emerald-400">
                HD
              </span>
            </div>
          </div>
        </div>

        {/* Doctor PiP */}
        <div className="absolute right-3 bottom-4 h-[84px] w-[66px] overflow-hidden rounded-2xl border-2 border-white/20 shadow-xl">
          <div className="relative h-full w-full bg-linear-to-br from-slate-700 to-slate-900">
            {isCameraOn ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative h-9 w-9 overflow-hidden rounded-full">
                  <Image
                    src="/doc.png"
                    alt="Doctor"
                    fill
                    className="object-cover object-top"
                  />
                </div>
              </div>
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
                <VideoOff className="h-4 w-4 text-white/50" />
                <span className="text-[8px] text-white/40">Off</span>
              </div>
            )}
            <div className="absolute right-0 bottom-1 left-0 text-center">
              <span className="text-[8px] font-medium text-white/60">You</span>
            </div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-10 bg-linear-to-t from-slate-900/60 to-transparent" />
      </div>

      {/* ── Control Bar ── */}
      <div className="flex shrink-0 items-center justify-between bg-slate-900 px-5 py-3">
        {/* Left: Mic + Camera */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleMute}
            className={`flex h-12 w-12 items-center justify-center rounded-full transition-all active:scale-95 ${
              isMuted
                ? "bg-red-500/25 ring-1 ring-red-500/50"
                : "bg-white/10 hover:bg-white/20"
            }`}
          >
            {isMuted ? (
              <MicOff className="h-5 w-5 text-red-400" />
            ) : (
              <Mic className="h-5 w-5 text-white/90" />
            )}
          </button>

          <button
            onClick={onToggleCamera}
            className={`flex h-12 w-12 items-center justify-center rounded-full transition-all active:scale-95 ${
              !isCameraOn
                ? "bg-red-500/25 ring-1 ring-red-500/50"
                : "bg-white/10 hover:bg-white/20"
            }`}
          >
            {!isCameraOn ? (
              <VideoOff className="h-5 w-5 text-red-400" />
            ) : (
              <Video className="h-5 w-5 text-white/90" />
            )}
          </button>
        </div>

        {/* Center: End Call — icon only */}
        <button
          onClick={onEndCall}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500 shadow-xl shadow-red-500/50 transition-transform active:scale-95"
        >
          <PhoneOff className="h-7 w-7 text-white" />
        </button>

        {/* Right: Chat + More */}
        <div className="flex items-center gap-3">
          <button className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition-all hover:bg-white/20 active:scale-95">
            <MessageSquare className="h-5 w-5 text-white/90" />
          </button>

          <button className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition-all hover:bg-white/20 active:scale-95">
            <MoreHorizontal className="h-5 w-5 text-white/90" />
          </button>
        </div>
      </div>

      {/* ── Doctor Panel ── */}
      <div className="flex flex-1 flex-col overflow-hidden rounded-t-3xl bg-background shadow-[0_-4px_20px_rgba(0,0,0,0.12)]">
        {/* Panel header */}
        <div className="flex shrink-0 items-center justify-between border-b border-border px-4 pt-3.5 pb-2.5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/10">
              <Stethoscope className="h-3.5 w-3.5 text-primary" />
            </div>
            Clinical Panel
          </h2>
          <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            <span className="text-[10px] font-semibold text-primary">
              AI Transcribing
            </span>
          </div>
        </div>

        {/* AI clinical notes */}
        <div className="flex-1 space-y-1.5 overflow-y-auto px-4 py-2">
          {clinicalNotes.map((note, index) => (
            <div
              key={index}
              className="animate-in rounded-xl border border-border bg-card p-2.5 duration-300 fade-in slide-in-from-left-2"
            >
              <p className="font-mono text-[11px] leading-relaxed text-muted-foreground">
                {note}
              </p>
            </div>
          ))}
          {clinicalNotes.length === 0 && (
            <div className="flex h-14 items-center justify-center">
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                <p className="text-[11px] text-muted-foreground">
                  Starting AI transcription...
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Action strip — 2 always visible, pull handle reveals 2 more */}
        <div className="shrink-0 border-t border-border bg-background">
          {/* Pull handle — toggles the hidden 2 buttons */}
          <button
            onClick={() => setIsActionsOpen((v) => !v)}
            className="flex w-full items-center justify-center gap-2 py-2 transition-colors active:bg-secondary/40"
            aria-label={
              isActionsOpen ? "Hide tools" : "Show more tools"
            }
          >
            <ChevronUp
              className={`h-3.5 w-3.5 text-muted-foreground/50 transition-transform duration-300 ${
                isActionsOpen ? "rotate-180" : ""
              }`}
            />
            <div className="h-1 w-10 rounded-full bg-border" />
            <ChevronUp
              className={`h-3.5 w-3.5 text-muted-foreground/50 transition-transform duration-300 ${
                isActionsOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Hidden 2 buttons — slide in from bottom when open */}
          {isActionsOpen && (
            <div className="grid animate-in grid-cols-2 gap-2 px-3 pb-2 duration-200 fade-in slide-in-from-bottom-2">
              <button className="flex items-center gap-2.5 rounded-xl bg-secondary px-3 py-3 text-left transition-transform active:scale-[0.98]">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <ClipboardList className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs leading-tight font-bold text-foreground">
                    Add Note
                  </p>
                  <p className="text-[10px] text-muted-foreground">Clinical</p>
                </div>
              </button>

              <button className="flex items-center gap-2.5 rounded-xl bg-secondary px-3 py-3 text-left transition-transform active:scale-[0.98]">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <History className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs leading-tight font-bold text-foreground">
                    History
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    Patient records
                  </p>
                </div>
              </button>
            </div>
          )}

          {/* Always-visible primary 2 buttons */}
          <div className="grid grid-cols-2 gap-2 px-3 pb-3">
            <button
              onClick={onRequestAnalysis}
              className="flex items-center gap-2.5 rounded-xl bg-primary px-3 py-3 text-left transition-transform active:scale-[0.98]"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/20">
                <FlaskConical className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-xs leading-tight font-bold text-white">
                  Lab Tests
                </p>
                <p className="text-[10px] text-white/70">Order</p>
              </div>
            </button>

            <button className="flex items-center gap-2.5 rounded-xl bg-secondary px-3 py-3 text-left transition-transform active:scale-[0.98]">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Pill className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs leading-tight font-bold text-foreground">
                  Prescribe
                </p>
                <p className="text-[10px] text-muted-foreground">Medication</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
