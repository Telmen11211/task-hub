import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { NavBar } from './components/layout/NavBar';
import Tasks from './pages/Tasks';  
import Notes from './pages/Notes';  
import About from './pages/About';  
import NotFound from './pages/NotFound'; 

export default function App() {
  return (
    <Router> {/* Router-ийг хамгийн гадна талд гаргавал context-д илүү тустай */}
      <AppProvider>
        <div className="bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 min-h-screen transition-colors duration-300">
          {/* Дээд талын навигацийн цэс */}
          <NavBar /> 
          
          {/* Үндсэн контент байрлах хэсэг */}
          <main className="max-w-4xl mx-auto px-4 py-6 md:py-10">
            <Routes>
              {/* Эхлэх үед шууд tasks руу шилжүүлнэ */}
              <Route path="/" element={<Navigate to="/tasks" replace />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/notes" element={<Notes />} />
              <Route path="/about" element={<About />} />
              
              {/* Таны асууж байсан NotFound хуудас энд ажиллана */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </AppProvider>
    </Router>
  );
}