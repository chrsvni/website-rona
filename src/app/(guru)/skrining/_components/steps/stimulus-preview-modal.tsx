'use client'

import { X, Maximize2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { TaskDefinition } from '@/lib/guttman-instrument'

interface StimulusPreviewModalProps {
  task: TaskDefinition | null
  onClose: () => void
}

export function StimulusPreviewModal({
  task,
  onClose,
}: StimulusPreviewModalProps) {
  if (!task) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#001D39]/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Kartu soal tugas ${task.order}`}
    >
      <div className="w-full max-w-3xl rounded-3xl bg-white border border-[#BDD8E9] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-[#f0f7fc] border-b border-[#BDD8E9]">
          <div className="flex items-center gap-2">
            <Maximize2 className="h-4 w-4 text-[#0A4174]" />
            <div>
              <h3 className="text-sm font-extrabold text-[#001D39]">
                {(task.stimulusTitle || `Kartu Soal — Tugas ${task.order}`).replace(/\s*\([^)]*\)/g, '')}
              </h3>
              <p className="text-[11px] text-[#49769F]">
                Tampilan layar besar untuk siswa (kunci jawaban disembunyikan)
              </p>
            </div>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="rounded-full h-8 w-8 p-0 text-[#001D39]"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-6 sm:p-10 space-y-6 bg-[#fffdf8] max-h-[75vh] overflow-y-auto">
          {task.stimulusStoryText && (
            <div className="p-6 rounded-2xl bg-white border-2 border-[#BDD8E9] shadow-sm">
              <p className="text-xl sm:text-2xl leading-relaxed font-medium text-[#001D39] tracking-wide">
                {task.stimulusStoryText}
              </p>
            </div>
          )}

          {task.stimulusGrid && (
            <div className="grid grid-cols-5 gap-3 sm:gap-4 max-w-lg mx-auto">
              {task.stimulusGrid.flatMap((row, rIdx) =>
                row.map((cell, cIdx) => (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    className="h-16 sm:h-20 rounded-2xl bg-white border-2 border-[#7BBDE8] flex items-center justify-center text-3xl sm:text-4xl font-black text-[#001D39] shadow-sm"
                  >
                    {cell}
                  </div>
                ))
              )}
            </div>
          )}

          {task.stimulusItems && task.stimulusItems.length > 0 && (
            <div
              className={`grid gap-3 ${
                task.code === 'TA10' || task.code === 'TC10' || task.code === 'TB9'
                  ? 'grid-cols-1'
                  : 'grid-cols-2 sm:grid-cols-3'
              }`}
            >
              {task.stimulusItems.map((rawItem, idx) => {
                // Hapus catatan kunci jawaban dalam tanda kurung panah untuk tampilan siswa
                const cleanItem = rawItem.replace(/\s*\(→.*?\)/g, '').replace(/\s*\(\/[a-z]+\/\)/gi, '')
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white border-2 border-[#BDD8E9] flex items-center justify-center text-center shadow-sm"
                  >
                    <span
                      className={`font-bold text-[#001D39] tracking-wide ${
                        task.code === 'TA10' || task.code === 'TC10' || task.code === 'TB9'
                          ? 'text-lg sm:text-xl text-left w-full'
                          : 'text-2xl sm:text-3xl'
                      }`}
                    >
                      {cleanItem}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <div className="px-6 py-3 bg-[#f0f7fc] border-t border-[#BDD8E9] flex justify-end">
          <Button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#0A4174] hover:bg-[#001D39] text-white text-xs px-5"
          >
            Tutup Kartu Soal
          </Button>
        </div>
      </div>
    </div>
  )
}
