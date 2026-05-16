import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import MyCourses from './pages/employee/MyCourses';
import Catalog from './pages/employee/Catalog';
import CourseDetail from './pages/employee/CourseDetail';
import LessonView from './pages/employee/LessonView';
import Quiz from './pages/employee/Quiz';
import Certificates from './pages/employee/Certificates';
import ManagerDashboard from './pages/manager/Dashboard';
import ManagerEmployees from './pages/manager/Employees';
import ManagerEmployeeDetail from './pages/manager/EmployeeDetail';
import ManagerCourses from './pages/manager/Courses';
import ManagerReports from './pages/manager/Reports';
import AdminImport from './pages/admin/AiImport';
import AdminCourses from './pages/admin/Courses';
import AdminCourseEditor from './pages/admin/CourseEditor';
import AdminMethodologies from './pages/admin/Methodologies';
import AdminQuestions from './pages/admin/QuestionBank';
import AdminOrg from './pages/admin/OrgStructure';
import AdminEmployees from './pages/admin/Employees';

function RootRedirect() {
  const { isAuthed, role } = useAuth();
  if (!isAuthed) return <Navigate to="/login" replace />;
  if (role === 'employee') return <Navigate to="/employee/my-courses" replace />;
  if (role === 'manager') return <Navigate to="/manager/dashboard" replace />;
  return <Navigate to="/admin/import" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        {/* Employee */}
        <Route
          path="/employee/my-courses"
          element={
            <ProtectedRoute allow={['employee']}>
              <MyCourses />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/catalog"
          element={
            <ProtectedRoute allow={['employee']}>
              <Catalog />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/courses/:courseId"
          element={
            <ProtectedRoute allow={['employee']}>
              <CourseDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/courses/:courseId/lessons/:lessonId"
          element={
            <ProtectedRoute allow={['employee']}>
              <LessonView />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/courses/:courseId/quiz"
          element={
            <ProtectedRoute allow={['employee']}>
              <Quiz />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/certificates"
          element={
            <ProtectedRoute allow={['employee']}>
              <Certificates />
            </ProtectedRoute>
          }
        />

        {/* Manager */}
        <Route
          path="/manager/dashboard"
          element={
            <ProtectedRoute allow={['manager']}>
              <ManagerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/employees"
          element={
            <ProtectedRoute allow={['manager']}>
              <ManagerEmployees />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/employees/:id"
          element={
            <ProtectedRoute allow={['manager']}>
              <ManagerEmployeeDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/courses"
          element={
            <ProtectedRoute allow={['manager']}>
              <ManagerCourses />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/reports"
          element={
            <ProtectedRoute allow={['manager']}>
              <ManagerReports />
            </ProtectedRoute>
          }
        />

        {/* Admin */}
        <Route
          path="/admin/import"
          element={
            <ProtectedRoute allow={['admin']}>
              <AdminImport />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/courses"
          element={
            <ProtectedRoute allow={['admin']}>
              <AdminCourses />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/courses/:id/edit"
          element={
            <ProtectedRoute allow={['admin']}>
              <AdminCourseEditor />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/methodologies"
          element={
            <ProtectedRoute allow={['admin']}>
              <AdminMethodologies />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/questions"
          element={
            <ProtectedRoute allow={['admin']}>
              <AdminQuestions />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/employees"
          element={
            <ProtectedRoute allow={['admin']}>
              <AdminEmployees />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/org"
          element={
            <ProtectedRoute allow={['admin']}>
              <AdminOrg />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="/" element={<RootRedirect />} />
      <Route path="*" element={<RootRedirect />} />
    </Routes>
  );
}
