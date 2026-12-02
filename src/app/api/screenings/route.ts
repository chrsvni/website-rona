import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { calculateScreeningBySystem } from '@/lib/screening-data'
import {
  calculateGuttmanScreening,
  DOMAIN_META,
  type PrerequisiteCheck,
  type ScreeningCategory,
  type TaskInputRecord,
} from '@/lib/guttman-instrument'
import { getServerSession } from '@/lib/auth'
import { createScreeningWithRegistration } from '@/lib/screening-registration'
import type { ScreeningWhereInput } from '@/generated/prisma/models'

const VALID_CATEGORIES = new Set<ScreeningCategory>([
  'DISLEKSIA',
  'DISGRAFIA',
  'DISKALKULIA',
  'KOMPREHENSIF',
])

export async function GET(request: Request) {
  try {
    const session = await getServerSession()
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Silakan login terlebih dahulu.' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const studentId = searchParams.get('studentId')
    const category = searchParams.get('category')

    const whereClause: ScreeningWhereInput = {}
    if (studentId) whereClause.studentId = studentId
    if (category) whereClause.category = category

    const screenings = await prisma.screening.findMany({
      where: whereClause,
      include: {
        student: true,
        teacher: {
          select: { id: true, name: true, schoolName: true, nip: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ success: true, data: screenings })
  } catch (error) {
    console.error('Error fetching screenings:', error)
    const message =
      error instanceof Error ? error.message : 'Gagal memuat data skrining.'
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession()
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Silakan login terlebih dahulu.' },
        { status: 401 }
      )
    }

    const body = (await request.json()) as {
      studentId?: string
      category?: string
      taskName?: string
      taskProofNotes?: string
      taskProofUrl?: string | null
      prerequisiteData?: PrerequisiteCheck
      taskInputs?: TaskInputRecord
      behaviorAnswers?: Array<{
        indicatorId: string
        score: number
        note?: string
      }>
      dailyIndication?: string
      dailyGeneralNote?: string
    }

    const {
      studentId,
      category,
      taskName,
      taskProofNotes,
      taskProofUrl,
      prerequisiteData,
      taskInputs,
      behaviorAnswers,
      dailyIndication,
      dailyGeneralNote,
    } = body

    if (
      !studentId ||
      !category ||
      !VALID_CATEGORIES.has(category as ScreeningCategory)
    ) {
      return NextResponse.json(
        { success: false, error: 'Data skrining atau kategori tidak valid.' },
        { status: 400 }
      )
    }

    const typedCategory = category as ScreeningCategory

    const student = await prisma.student.findUnique({
      where: { id: studentId },
    })

    if (!student) {
      return NextResponse.json(
        { success: false, error: 'Siswa tidak ditemukan.' },
        { status: 404 }
      )
    }

    const teacher = await prisma.user.findUnique({ where: { id: session.id } })
    if (!teacher) {
      return NextResponse.json(
        { success: false, error: 'Data guru pengampu tidak ditemukan.' },
        { status: 404 }
      )
    }

    // Mode Utama: Instrumen Skala Guttman (Sesi 1 -> Sesi 2 otomatis)
    if (taskInputs && typeof taskInputs === 'object') {
      const guttmanResult = calculateGuttmanScreening(
        typedCategory,
        taskInputs,
        student.name
      )

      const serializedChecklist = guttmanResult.domainResults.flatMap((dr) =>
        dr.items.map((item) => ({
          indicatorId: item.code,
          code: item.code,
          domain: item.domain,
          title: item.signObserved,
          sourceTaskCode: item.sourceTaskCode,
          score: item.visible,
          visible: item.visible,
          note: item.observedSummary,
          ruleDescription: item.ruleDescription,
        }))
      )

      const resolvedTaskName =
        taskName ||
        (typedCategory === 'KOMPREHENSIF'
          ? 'Skrining Membaca, Menulis & Berhitung (3 Bidang)'
          : `Skrining ${DOMAIN_META[typedCategory].name}`)

      const newScreening = await createScreeningWithRegistration(
        (registrationNumber, completedAt) =>
          prisma.screening.create({
            data: {
              registrationNumber,
              studentId: student.id,
              teacherId: teacher.id,
              category: typedCategory,
              taskName: resolvedTaskName,
              taskProofNotes:
                taskProofNotes?.trim() ||
                'Seluruh tugas telah diberikan kepada siswa dan dicatat oleh guru.',
              taskProofUrl: taskProofUrl || null,
              behaviorAnswers: JSON.stringify(serializedChecklist),
              dailyIndication: dailyIndication?.trim() || null,
              dailyGeneralNote: dailyGeneralNote?.trim() || null,
              totalScore: guttmanResult.totalScore,
              maxPossibleScore: guttmanResult.maxScore,
              percentageScore: guttmanResult.percentageScore,
              riskLevel: guttmanResult.riskLevel,
              systemRecommendation: null,
              actionPlan: null,
              instrumentVersion: 'GUTTMAN_V1',
              prerequisiteData: prerequisiteData
                ? JSON.stringify(prerequisiteData)
                : null,
              taskInputs: JSON.stringify(taskInputs),
              guttmanSummary: JSON.stringify(guttmanResult),
              highestVisibleItem: guttmanResult.highestVisibleItem,
              isSequential: guttmanResult.isSequential,
              status: 'COMPLETED',
              completedAt,
            },
          })
      )

      if (dailyIndication?.trim() || dailyGeneralNote?.trim()) {
        await prisma.dailyNote.create({
          data: {
            studentId: student.id,
            teacherId: teacher.id,
            note: [dailyIndication?.trim(), dailyGeneralNote?.trim()]
              .filter(Boolean)
              .join(' — '),
            tag:
              typedCategory === 'DISLEKSIA'
                ? 'Membaca'
                : typedCategory === 'DISGRAFIA'
                  ? 'Menulis'
                  : typedCategory === 'DISKALKULIA'
                    ? 'Menghitung'
                    : 'Fokus',
          },
        })
      }

      return NextResponse.json({
        success: true,
        data: newScreening,
        diagnosis: guttmanResult,
      })
    }

    // Fallback untuk payload legacy bila ada
    if (
      !behaviorAnswers ||
      !Array.isArray(behaviorAnswers) ||
      typedCategory === 'KOMPREHENSIF'
    ) {
      return NextResponse.json(
        {
          success: false,
          error: 'Data isian Sesi 1 (taskInputs) tidak lengkap.',
        },
        { status: 400 }
      )
    }

    const legacyDiagnosis = calculateScreeningBySystem(
      typedCategory,
      behaviorAnswers,
      student.name
    )

    const legacyScreening = await createScreeningWithRegistration(
      (registrationNumber, completedAt) =>
        prisma.screening.create({
          data: {
            registrationNumber,
            studentId: student.id,
            teacherId: teacher.id,
            category: typedCategory,
            taskName: taskName || `Observasi Tugas ${typedCategory}`,
            taskProofNotes:
              taskProofNotes || 'Bukti pengerjaan tugas observasi siswa.',
            taskProofUrl: taskProofUrl || null,
            behaviorAnswers: JSON.stringify(behaviorAnswers),
            dailyIndication: dailyIndication || null,
            dailyGeneralNote: dailyGeneralNote || null,
            totalScore: legacyDiagnosis.totalScore,
            maxPossibleScore: legacyDiagnosis.maxScore,
            percentageScore: legacyDiagnosis.percentageScore,
            riskLevel: legacyDiagnosis.riskLevel,
            systemRecommendation: legacyDiagnosis.systemRecommendation,
            actionPlan: legacyDiagnosis.actionPlan,
            instrumentVersion: 'LEGACY_V0',
            status: 'COMPLETED',
            completedAt,
          },
        })
    )

    return NextResponse.json({
      success: true,
      data: legacyScreening,
      diagnosis: legacyDiagnosis,
    })
  } catch (error) {
    console.error('Error creating screening:', error)
    const message =
      error instanceof Error ? error.message : 'Gagal menyimpan hasil skrining.'
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    )
  }
}
