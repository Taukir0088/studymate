import { X } from 'lucide-react'

function Modal({ title, onClose, children }) {
  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4 animate-[modal-fade_150ms_ease-out] motion-reduce:animate-none"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-slate-200/80 shadow-2xl p-6 animate-[modal-pop_180ms_ease-out] motion-reduce:animate-none"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-100">
          <h2 className="text-lg sm:text-xl font-bold text-ink">{title}</h2>
          <button
            className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-muted hover:text-ink hover:bg-slate-100 active:scale-95 motion-reduce:transform-none transition-all duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export default Modal
