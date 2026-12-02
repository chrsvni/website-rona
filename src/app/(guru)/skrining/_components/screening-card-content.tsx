import { AlertCircle } from 'lucide-react'
import {
  Step1StudentProfile,
  Step2TaskGuide,
  Step3BehaviorObservation,
  Step4RecapRecommendation,
} from './steps'
import { ScreeningNavigation } from './screening-navigation'
import type { ScreeningWizardReturn } from '../_hooks/use-screening-wizard'

interface ScreeningCardContentProps {
  wizard: ScreeningWizardReturn
}

export function ScreeningCardContent({ wizard }: ScreeningCardContentProps) {
  const {
    currentStep,
    setCurrentStep,
    validationError,
    studentsState,
    formState,
    saveState,
    guttmanPreview,
  } = wizard

  return (
    <div className="glass-card p-6 sm:p-8 rounded-3xl shadow-xl min-h-[450px] flex flex-col justify-between">
      <div className="space-y-4">
        {validationError && (
          <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 font-semibold flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
            <span>{validationError}</span>
          </div>
        )}

        {currentStep === 1 && (
          <Step1StudentProfile
            students={studentsState.students}
            selectedStudentId={studentsState.selectedStudentId}
            onSelectStudent={studentsState.setSelectedStudentId}
            prerequisites={formState.prerequisites}
            setPrerequisites={formState.setPrerequisites}
          />
        )}

        {currentStep === 2 && (
          <Step2TaskGuide
            activeDomains={formState.activeDomains}
            taskInputs={formState.taskInputs}
            onUpdateField={formState.updateTaskField}
            taskProofNotes={formState.taskProofNotes}
            setTaskProofNotes={formState.setTaskProofNotes}
            taskProofUrl={formState.taskProofUrl}
            setTaskProofUrl={formState.setTaskProofUrl}
          />
        )}

        {currentStep === 3 && (
          <Step3BehaviorObservation
            guttmanPreview={guttmanPreview}
            dailyIndication={formState.dailyIndication}
            setDailyIndication={formState.setDailyIndication}
            dailyGeneralNote={formState.dailyGeneralNote}
            setDailyGeneralNote={formState.setDailyGeneralNote}
            onBackToSession1={() => setCurrentStep(2)}
          />
        )}

        {currentStep === 4 && (
          <Step4RecapRecommendation
            studentName={studentsState.selectedStudent?.name || 'Siswa'}
            studentClass={studentsState.selectedStudent?.className || '-'}
            guttmanPreview={guttmanPreview}
            dailyIndication={formState.dailyIndication}
            savedScreeningId={saveState.savedScreeningId}
            isSubmitting={saveState.isSubmitting}
            onSave={wizard.handleSave}
            onPrint={wizard.handlePrint}
          />
        )}
      </div>

      <ScreeningNavigation
        currentStep={currentStep}
        isSubmitting={saveState.isSubmitting}
        savedScreeningId={saveState.savedScreeningId}
        onPrev={wizard.handlePrev}
        onNext={wizard.handleNext}
        onReturnToStudents={wizard.handleReturnToStudents}
      />
    </div>
  )
}
