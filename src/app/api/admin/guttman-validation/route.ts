import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from '@/lib/auth'
import {
  computeScaleValidationStats,
  type DomainCode,
  type DomainGuttmanEvaluation,
  type GuttmanScreeningResult,
} from '@/lib/guttman-instrument'

const DOMAINS: DomainCode[] = ['DISLEKSIA', 'DISGRAFIA', 'DISKALKULIA']

export async function GET(request: Request) {
  try {
    const session = await getServerSession()
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Silakan login terlebih dahulu.' },
        { status: 401 }
      )
    }
    if (session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, error: 'Akses ditolak.' },
        { status: 403 }
      )
    }

    const { searchParams } = new URL(request.url)
    const format = searchParams.get('format')

    const screenings = await prisma.screening.findMany({
      where: { instrumentVersion: 'GUTTMAN_V1' },
      include: {
        student: { select: { id: true, name: true, className: true, age: true, gender: true } },
        teacher: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: 'desc' },
    })

    const domainBuckets: Record<DomainCode, DomainGuttmanEvaluation[]> = {
      DISLEKSIA: [],
      DISGRAFIA: [],
      DISKALKULIA: [],
    }

    const rowsForCsv: string[][] = []

    for (const sc of screenings) {
      if (!sc.guttmanSummary) continue
      try {
        const parsed = JSON.parse(sc.guttmanSummary) as GuttmanScreeningResult
        for (const dr of parsed.domainResults ?? []) {
          if (domainBuckets[dr.domain]) {
            domainBuckets[dr.domain].push(dr)
          }
          const itemMap = new Map(dr.items.map((it) => [it.order, it.visible]))
          rowsForCsv.push([
            sc.id,
            sc.createdAt.toISOString(),
            sc.student.name,
            sc.student.className,
            String(sc.student.age ?? ''),
            sc.teacher.name,
            dr.domain,
            String(dr.totalVisible),
            dr.highestVisibleCode ?? '-',
            dr.isSequential ? 'Ya' : 'Tidak',
            String(dr.sequenceErrors),
            dr.categoryLabel,
            ...Array.from({ length: 10 }, (_, idx) =>
              String(itemMap.get(idx + 1) ?? 0)
            ),
          ])
        }
      } catch {
        // skip malformed json
      }
    }

    if (format === 'csv') {
      const header = [
        'screening_id',
        'tanggal',
        'nama_siswa',
        'kelas',
        'usia',
        'guru',
        'domain',
        'total_terlihat_0_10',
        'butir_tertinggi',
        'pola_berurutan',
        'jumlah_kesalahan_pola',
        'kategori_sementara',
        'B1',
        'B2',
        'B3',
        'B4',
        'B5',
        'B6',
        'B7',
        'B8',
        'B9',
        'B10',
      ]
      const escapeCsv = (val: string) =>
        `"${val.replaceAll('"', '""')}"`
      const csvBody = [header, ...rowsForCsv]
        .map((row) => row.map(escapeCsv).join(','))
        .join('\r\n')

      return new NextResponse(csvBody, {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition':
            'attachment; filename="rona-uji-skala-guttman.csv"',
        },
      })
    }

    const validationStats = DOMAINS.map((d) =>
      computeScaleValidationStats(d, domainBuckets[d])
    )

    return NextResponse.json({
      success: true,
      data: {
        totalRecords: screenings.length,
        domains: validationStats,
      },
    })
  } catch (error) {
    console.error('Error computing Guttman validation stats:', error)
    return NextResponse.json(
      { success: false, error: 'Gagal menghitung statistik validasi skala.' },
      { status: 500 }
    )
  }
}
