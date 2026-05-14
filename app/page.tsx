'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar, DollarSign, Wrench, Plus, ChevronRight } from 'lucide-react'
import Link from 'next/link'

interface Vehicle {
  id: string
  name: string
  type: string
  plate: string
  purchaseDate: string
}

interface Maintenance {
  id: string
  vehicleId: string
  type: string
  scheduledDate: string
  completed: boolean
}

export default function Dashboard() {
  const [vehicles] = useState<Vehicle[]>([
    { id: '1', name: '아반테', type: '소형 세단', plate: '12가3456', purchaseDate: '2020-06-15' },
    { id: '2', name: '싼타페', type: 'SUV', plate: '34나5678', purchaseDate: '2021-03-20' },
  ])

  const [maintenances] = useState<Maintenance[]>([
    { id: 'm1', vehicleId: '1', type: '정기검사', scheduledDate: '2024-01-15', completed: false },
    { id: 'm2', vehicleId: '1', type: '정비', scheduledDate: '2024-01-18', completed: false },
    { id: 'm3', vehicleId: '2', type: '보험료', scheduledDate: '2024-01-20', completed: false },
    { id: 'm4', vehicleId: '2', type: '정기검사', scheduledDate: '2024-01-25', completed: false },
  ])

  const [costs] = useState<Array<{ id: string; category: string; amount: number; date: string }>>([
    { id: 'c1', category: '연료비', amount: 45000, date: '2024-01-10' },
    { id: 'c2', category: '수리비', amount: 120000, date: '2024-01-08' },
    { id: 'c3', category: '보험료', amount: 350000, date: '2024-01-01' },
  ])

  const upcomingMaint = maintenances
    .filter(m => !m.completed)
    .sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime())
    .slice(0, 5)

  const totalCost = costs.reduce((sum, c) => sum + c.amount, 0)

  return (
    <div className="space-y-6">
      {/* 헤더 섹션 */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">대시보드</h2>
          <p className="text-gray-500 mt-1">차량 정보와 유지보수 일정을 한눈에 확인하세요</p>
        </div>
        <div className="flex gap-2">
          <Link href="/vehicles/add">
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              차량 추가
            </Button>
          </Link>
        </div>
      </div>

      {/* 요약 통계 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">등록된 차량</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{vehicles.length}</div>
            <p className="text-xs text-gray-500 mt-2">총 {vehicles.length}대 관리 중</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">예정된 유지보수</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">{upcomingMaint.length}</div>
            <p className="text-xs text-gray-500 mt-2">다가오는 일정</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">최근 비용</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">₩{(totalCost / 1000).toFixed(0)}k</div>
            <p className="text-xs text-gray-500 mt-2">{costs.length}건 기록</p>
          </CardContent>
        </Card>
      </div>

      {/* 7일 이내 유지보수 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            7일 이내 예정 (미리보기)
          </CardTitle>
          <CardDescription>가장 긴급한 작업부터 표시됩니다</CardDescription>
        </CardHeader>
        <CardContent>
          {upcomingMaint.length > 0 ? (
            <div className="space-y-3">
              {upcomingMaint.slice(0, 3).map((maint) => {
                const vehicle = vehicles.find(v => v.id === maint.vehicleId)
                return (
                  <div key={maint.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div>
                      <p className="font-semibold text-gray-900">{vehicle?.name} - {maint.type}</p>
                      <p className="text-sm text-gray-500">{new Date(maint.scheduledDate).toLocaleDateString('ko-KR')}</p>
                    </div>
                    <Wrench className="w-5 h-5 text-orange-500" />
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-4">예정된 유지보수가 없습니다</p>
          )}
        </CardContent>
      </Card>

      {/* 빠른 링크 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link href="/vehicles">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>차량 목록</span>
                <ChevronRight className="w-5 h-5" />
              </CardTitle>
              <CardDescription>보유 차량을 관리하세요</CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/maintenance">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>유지보수 등록</span>
                <ChevronRight className="w-5 h-5" />
              </CardTitle>
              <CardDescription>정기 검사 및 정비 일정</CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/costs">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>비용 관리</span>
                <ChevronRight className="w-5 h-5" />
              </CardTitle>
              <CardDescription>월별/연별 비용 분석</CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/calendar">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>캘린더</span>
                <ChevronRight className="w-5 h-5" />
              </CardTitle>
              <CardDescription>예정된 일정 확인</CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </div>
    </div>
  )
}
