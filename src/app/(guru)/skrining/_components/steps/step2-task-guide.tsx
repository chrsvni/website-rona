'use client'

import { useState } from 'react'
import {
  BookOpen,
  ClipboardList,
  Eye,
  Minus,
  Plus,
  Clock,
  Info,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  DOMAIN_META,
  getTasksByDomain,
  type DomainCode,
  type TaskDefinition,
  type TaskInputRecord,
} from '@/lib/guttman-instrument'
import { TaskStopwatch } from './task-stopwatch'
import { StimulusPreviewModal } from './stimulus-preview-modal'

interface Step2TaskGuideProps {
  activeDomains: DomainCode[]
  taskInputs: TaskInputRecord
  onUpdateField: (
    taskCode: string,
    fieldKey: string,
    value: number | boolean
  ) => void
  taskProofNotes: string
  setTaskProofNotes: (val: string) => void
  taskProofUrl: string
  setTaskProofUrl: (val: string) => void
}

export function Step2TaskGuide({
  activeDomains,
  taskInputs,
  onUpdateField,
  taskProofNotes,
  setTaskProofNotes,
  taskProofUrl,
  setTaskProofUrl,
}: Step2TaskGuideProps) {
  const [selectedDomainTab, setSelectedDomainTab] = useState<DomainCode>(
    activeDomains[0] || 'DISLEKSIA'
  )
  const [previewTask, setPreviewTask] = useState<TaskDefinition | null>(null)

  const effectiveDomain: DomainCode = activeDomains.includes(selectedDomainTab)
    ? selectedDomainTab
    : activeDomains[0] || 'DISLEKSIA'

  const domainMeta = DOMAIN_META[effectiveDomain]
  const tasks = getTasksByDomain(effectiveDomain)

  function handleNumericStep(
    taskCode: string,
    key: string,
    delta: number,
    min = 0,
    max = 999
  ) {
    const current = Number(taskInputs[taskCode]?.[key] ?? min)
    const next = Math.min(max, Math.max(min, current + delta))
    onUpdateField(taskCode, key, next)
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-[#BDD8E9]/40 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Badge
              variant={
                effectiveDomain === 'DISLEKSIA'
                  ? 'disleksia'
                  : effectiveDomain === 'DISGRAFIA'
                    ? 'disgrafia'
                    : 'diskalkulia'
              }
            >
              Bidang: {domainMeta.name}
            </Badge>
            <span className="text-xs text-[#49769F] flex items-center gap-1">
              <Clock className="h-3 w-3" /> {domainMeta.duration}
            </span>
          </div>
          <h3 className="text-lg font-bold text-[#001D39] mt-2">
            Daftar Tugas Siswa (10 Tugas: Mudah → Sulit)
          </h3>
          <p className="text-xs text-[#49769F]">
            Berikan seluruh 10 tugas sesuai urutan. Guru cukup mengamati dan
            mencatat hasilnya pada kolom <strong>Catat Hasil Siswa</strong>.
          </p>
        </div>
      </div>

      {/* Sub-tab domain bila mode 3 Bidang */}
      {activeDomains.length > 1 && (
        <div className="flex flex-wrap items-center gap-2">
          {activeDomains.map((dom) => {
            const meta = DOMAIN_META[dom]
            const active = dom === effectiveDomain
            return (
              <button
                key={dom}
                type="button"
                onClick={() => setSelectedDomainTab(dom)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
                  active
                    ? 'bg-[#0A4174] text-white border-[#0A4174] shadow-sm'
                    : 'bg-white/80 text-[#001D39] border-[#BDD8E9] hover:bg-[#e8f3fa]'
                }`}
              >
                {meta.name}
              </button>
            )
          })}
        </div>
      )}

      {/* Bahan / Alat Domain */}
      <div className="p-4 rounded-2xl bg-[#e8f3fa]/70 border border-[#7BBDE8]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-[#0A4174] uppercase tracking-wider flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5" /> Perlengkapan &amp; Bahan{' '}
            {domainMeta.name}
          </h4>
          <ul className="text-xs text-[#001D39] flex flex-wrap gap-x-4 gap-y-1">
            {domainMeta.materials.map((m, idx) => (
              <li key={idx}>• {m}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Petunjuk singkat */}
      <div className="p-3.5 rounded-2xl bg-amber-50/90 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
        <Info className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
        <span>
          <strong>Petunjuk:</strong> Pada tahap ini guru belum menilai hasil
          akhir. Simpan lembar kerja tulisan atau hitungan siswa jika ada, lalu
          lanjutkan ke tahap berikutnya agar sistem menghitung tanda kesulitan
          secara otomatis.
        </span>
      </div>

      {/* Daftar 10 Tugas */}
      <div className="space-y-4">
        {tasks.map((task) => {
          const values = taskInputs[task.code] ?? {}
          const hasStimulus = Boolean(
            task.stimulusItems?.length ||
              task.stimulusGrid?.length ||
              task.stimulusStoryText
          )

          return (
            <div
              key={task.code}
              className="p-4 sm:p-5 rounded-2xl bg-white/85 border border-[#BDD8E9]/80 shadow-sm space-y-4"
            >
              <div className="flex flex-col gap-4">
                {/* Bagian Atas: Kode, Ucapkan ke siswa, Materi */}
                <div className="w-full space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-extrabold bg-[#0A4174] text-white">
                      Tugas {task.order}
                    </span>
                    <span className="text-[11px] font-semibold text-[#49769F]">
                      dari 10 tugas
                    </span>
                    {hasStimulus && (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => setPreviewTask(task)}
                        className="ml-auto shrink-0 h-7 px-3 rounded-full text-[11px] font-semibold border-[#7BBDE8] text-[#0A4174] bg-[#f0f7fc] hover:bg-[#e8f3fa]"
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        Buka Kartu Soal
                      </Button>
                    )}
                  </div>

                  <div className="p-3 rounded-xl bg-[#f0f7fc] border border-[#BDD8E9]/70">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#49769F] block">
                      Ucapkan ke siswa:
                    </span>
                    <p className="text-sm font-bold text-[#001D39] mt-0.5">
                      {task.sayToStudent}
                    </p>
                  </div>

                  <div className="text-xs text-[#001D39] space-y-1">
                    <p>
                      <strong className="text-[#49769F]">Materi:</strong>{' '}
                      {task.materialSummary}
                    </p>
                    {task.stimulusStoryText && (
                      <div className="p-3 rounded-xl bg-[#fffdf7] border border-amber-200/80 text-xs leading-relaxed text-[#001D39] mt-1">
                        <span className="text-[10px] font-bold uppercase text-amber-800 block mb-0.5">
                          Teks Bacaan / Kalimat:
                        </span>
                        {task.stimulusStoryText}
                      </div>
                    )}
                    {task.answerKeyNote && (
                      <p className="text-[11px] text-[#4E8EA2] bg-[#f0f9fa] px-2.5 py-1.5 rounded-lg border border-[#6EA2B3]/30">
                        <strong>Panduan / Kunci Guru:</strong>{' '}
                        {task.answerKeyNote}
                      </p>
                    )}
                  </div>
                </div>

                {/* Bagian Bawah: Catat Hasil Siswa */}
                <div className="w-full p-3.5 rounded-2xl bg-[#f8fbfe] border border-[#BDD8E9] space-y-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0A4174]">
                    <ClipboardList className="h-3.5 w-3.5" />
                    <span>Catat Hasil Siswa (Tugas {task.order})</span>
                  </div>

                  {task.fields.map((field) => {
                    const currentVal = values[field.key] ?? field.defaultValue

                    if (field.type === 'boolean') {
                      const boolVal = Boolean(currentVal)
                      return (
                        <div key={field.key} className="space-y-1.5">
                          <Label className="text-xs font-semibold text-[#001D39]">
                            {field.label}
                          </Label>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateField(task.code, field.key, true)
                              }
                              className={`h-9 rounded-xl text-xs font-bold border transition-all ${
                                boolVal
                                  ? 'bg-[#0A4174] text-white border-[#0A4174] shadow-sm'
                                  : 'bg-white text-[#49769F] border-[#BDD8E9] hover:bg-[#e8f3fa]'
                              }`}
                            >
                              Ya
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateField(task.code, field.key, false)
                              }
                              className={`h-9 rounded-xl text-xs font-bold border transition-all ${
                                !boolVal
                                  ? 'bg-[#0A4174] text-white border-[#0A4174] shadow-sm'
                                  : 'bg-white text-[#49769F] border-[#BDD8E9] hover:bg-[#e8f3fa]'
                              }`}
                            >
                              Tidak
                            </button>
                          </div>
                          {field.helperText && (
                            <p className="text-[10px] text-[#49769F]">
                              {field.helperText}
                            </p>
                          )}
                        </div>
                      )
                    }

                    const numVal = Number(currentVal ?? 0)
                    const min = field.min ?? 0
                    const max = field.max ?? 999

                    return (
                      <div key={field.key} className="space-y-1.5">
                        <Label className="text-xs font-semibold text-[#001D39]">
                          {field.label}
                        </Label>

                        <div className="flex items-center gap-1.5">
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              handleNumericStep(
                                task.code,
                                field.key,
                                -1,
                                min,
                                max
                              )
                            }
                            className="h-9 w-9 p-0 shrink-0 rounded-xl border-[#BDD8E9]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </Button>
                          <Input
                            type="number"
                            min={min}
                            max={max}
                            value={numVal}
                            onChange={(e) => {
                              const parsed = parseInt(e.target.value, 10)
                              const clamped = Number.isNaN(parsed)
                                ? min
                                : Math.min(max, Math.max(min, parsed))
                              onUpdateField(task.code, field.key, clamped)
                            }}
                            className="h-9 text-center font-bold text-sm bg-white"
                          />
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              handleNumericStep(
                                task.code,
                                field.key,
                                1,
                                min,
                                max
                              )
                            }
                            className="h-9 w-9 p-0 shrink-0 rounded-xl border-[#BDD8E9]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </Button>
                        </div>

                        {field.hasStopwatch && (
                          <TaskStopwatch
                            countdownSeconds={field.countdownSeconds}
                            onApplySeconds={
                              field.countdownSeconds
                                ? undefined
                                : (sec) =>
                                    onUpdateField(task.code, field.key, sec)
                            }
                          />
                        )}

                        {field.helperText && (
                          <p className="text-[10px] text-[#49769F]">
                            {field.helperText}
                          </p>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Catatan Lembar Kerja Fisik */}
      <div className="p-4 rounded-2xl bg-[#f4f9fd] border border-[#BDD8E9]/80 space-y-3">
        <Label className="text-xs font-bold text-[#001D39]">
          Catatan Lembar Kerja &amp; Pelaksanaan Tugas (Opsional)
        </Label>
        <Textarea
          placeholder="Catat ringkasan lembar kerja tulisan/hitungan siswa atau kondisi saat mengerjakan tugas..."
          rows={2}
          value={taskProofNotes}
          onChange={(e) => setTaskProofNotes(e.target.value)}
          className="bg-white text-xs"
        />
        <div>
          <Label className="text-[11px] font-semibold text-[#49769F]">
            Tautan Foto Lembar Kerja Siswa (Opsional)
          </Label>
          <Input
            placeholder="https://drive.google.com/... atau tautan arsip lembar tugas"
            value={taskProofUrl}
            onChange={(e) => setTaskProofUrl(e.target.value)}
            className="bg-white text-xs mt-1"
          />
        </div>
      </div>

      <StimulusPreviewModal
        task={previewTask}
        onClose={() => setPreviewTask(null)}
      />
    </div>
  )
}
