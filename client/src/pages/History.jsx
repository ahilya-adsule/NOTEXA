import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { FiArrowLeft } from "react-icons/fi";
import Navbar from "../components/Navbar";
import FinalResult from "../components/FinalResult";
import { getMyNotes, getSingleNote } from "../services/api";

function History() {
  const navigate = useNavigate();

  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [noteLoading, setNoteLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    let ignore = false;
    (async () => {
      try {
        const data = await getMyNotes();
        if (!ignore) {
          setNotes(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.log(err);
      } finally {
        if (!ignore) setLoading(false);
      }
    })();
    return () => {
      ignore = true;
    };
  }, []);

  const openNote = async (id) => {
    try {
      setNoteLoading(true);
      setIsSidebarOpen(false);
      const data = await getSingleNote(id);
      setSelectedNote(data);
    } catch (err) {
      console.log(err);
    } finally {
      setNoteLoading(false);
    }
  };

  const renderSidebarContent = () => (
    <>
      <motion.button
        type="button"
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => {
          setIsSidebarOpen(false);
          navigate("/notes");
        }}
        className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-sm font-medium text-left text-white shadow-sm hover:shadow-[0_6px_20px_rgba(56,189,248,0.25)] transition cursor-pointer"
      >
        + New Notes
      </motion.button>

      <h2 className="text-sm font-semibold px-1 text-white/90">Your Notes</h2>

      {loading ? (
        <p className="text-xs text-blue-100/70 px-1">Loading...</p>
      ) : notes.length === 0 ? (
        <p className="text-xs text-blue-100/70 px-1">No notes yet.</p>
      ) : (
        <div className="space-y-2.5 max-h-[70vh] overflow-y-auto pr-1">
          {notes.map((note) => (
            <motion.div
              key={note._id}
              onClick={() => openNote(note._id)}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              className={`rounded-xl p-3.5 border cursor-pointer transition ${
                selectedNote?._id === note._id
                  ? "bg-indigo-600/40 border-cyan-300/60 shadow-[0_4px_20px_rgba(56,189,248,0.2)]"
                  : "bg-white/5 hover:bg-white/15 border-white/10 hover:border-cyan-300/40 hover:shadow-[0_4px_16px_rgba(0,0,0,0.25)]"
              }`}
            >
              <h3 className="text-sm font-semibold text-white capitalize">
                {note.topic}
              </h3>

              {(note.classLevel || note.examType) && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {note.classLevel && (
                    <span className="px-2 py-0.5 rounded bg-slate-700/80 text-slate-200 text-[11px]">
                      ClassLevel : {note.classLevel}
                    </span>
                  )}
                  {note.examType && (
                    <span className="px-2 py-0.5 rounded bg-purple-500/25 text-purple-200 text-[11px]">
                      {note.examType}
                    </span>
                  )}
                </div>
              )}

              {(note.includeDiagram ||
                note.includeChart ||
                note.revisionMode) && (
                <div className="flex flex-wrap gap-2 mt-2 text-[11px] text-blue-100/80">
                  {note.includeDiagram && <span>📊 Diagram</span>}
                  {note.includeChart && <span>📈 Chart</span>}
                  {note.revisionMode && <span>⚡ Revision</span>}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </>
  );

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-notexa-premium text-white px-8 sm:px-14 lg:px-24 xl:px-32 py-6 lg:py-8">
      <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

      {/* Mobile & Medium Slide-over Sidebar Drawer */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 z-[55] bg-black/55 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              className="fixed inset-y-0 left-0 z-[60] w-72 bg-slate-900/95 backdrop-blur-xl border-r border-white/20 p-5 shadow-2xl space-y-4 overflow-y-auto lg:hidden"
            >
              <button
                type="button"
                onClick={() => setIsSidebarOpen(false)}
                className="inline-flex items-center gap-2 text-sm font-medium text-blue-200 hover:text-white cursor-pointer"
              >
                <FiArrowLeft />
                <span>back</span>
              </button>

              {renderSidebarContent()}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="w-full max-w-7xl mx-auto mt-8 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Desktop Left Sidebar */}
        <motion.aside
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{
            y: -4,
            boxShadow: "0 16px 40px rgba(56, 189, 248, 0.16)",
          }}
          transition={{ duration: 0.6 }}
          className="hidden lg:block lg:col-span-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 hover:border-cyan-300/35 p-4 shadow-[0_8px_32px_rgba(0,0,0,0.3)] space-y-4 transition-colors"
        >
          {renderSidebarContent()}
        </motion.aside>

        {/* Right Notes Viewer */}
        <motion.main
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-9 min-w-0 rounded-2xl bg-white p-6 min-h-[75vh] shadow-[0_15px_40px_rgba(0,0,0,0.15)] text-gray-800 flex flex-col"
        >
          {noteLoading && (
            <p className="text-center text-gray-500 my-auto">
              Loading notes...
            </p>
          )}
          {!noteLoading && !selectedNote && (
            <div className="flex-1 flex items-center justify-center text-gray-400">
              Select a topic from the Sidebar
            </div>
          )}
          {!noteLoading && selectedNote?.content && (
            <FinalResult
              result={selectedNote.content}
              topic={selectedNote.topic}
            />
          )}
        </motion.main>
      </div>
    </div>
  );
}

export default History;
