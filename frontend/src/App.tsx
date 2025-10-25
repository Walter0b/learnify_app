import { Routes, Route, useParams, Navigate } from 'react-router-dom'
import LessonPage from './pages/LessonPage'
import Navbar from './components/NavBar'
import Footer from './components/Footer'
import { DarkModeProvider } from './context/DarkModeContext'
import { CourseDetails } from './pages/CourseDetails'
import { Home } from './pages/Home'
import courses from './dummydata/courses'
import lessons from './dummydata/lessons'
import type { Course } from './types/course'
import type { Lesson } from './types/lesson'


const CourseDetailsWrapper: React.FC<{ courses: Course[]; lessons: Lesson[] }> = ({ courses, lessons }) => {
  const { id } = useParams<{ id: string }>()
  const courseId = id ? Number(id) : undefined

  if (courseId === undefined || isNaN(courseId)) {
    return <Navigate to="/" replace />
  }

  const course = courses.find(c => c.id === courseId)

  if (!course) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Course Not Found
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          The course you're looking for doesn't exist.
        </p>
        <a href="/" className="text-blue-500 hover:text-blue-600">
          Return to Home
        </a>
      </div>
    )
  }

  const courseLessons = lessons.filter(lesson => lesson.courseId === courseId)

  return <CourseDetails course={course} lessons={courseLessons} />
}

const LessonPageWrapper: React.FC<{ lessons: Lesson[] }> = ({ lessons }) => {
  const { id } = useParams<{ id: string }>()
  const lessonId = id ? Number(id) : undefined

  if (lessonId === undefined || isNaN(lessonId)) {
    return <Navigate to="/" replace />
  }

  const lesson = lessons.find(l => l.id === lessonId)

  if (!lesson) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Lesson Not Found
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          The lesson you're looking for doesn't exist.
        </p>
        <a href="/" className="text-blue-500 hover:text-blue-600">
          Return to Home
        </a>
      </div>
    )
  }

  return <LessonPage lesson={lesson} />
}

export default function App() {
  return (
    <DarkModeProvider>
      <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 transition-colors duration-300">
        <Navbar />
        <main className="container mx-auto px-4 py-6 flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/courses/:id"
              element={<CourseDetailsWrapper courses={courses} lessons={lessons} />}
            />
            <Route
              path="/lessons/:id"
              element={<LessonPageWrapper lessons={lessons} />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </DarkModeProvider>
  )
}