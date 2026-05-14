'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Check } from 'lucide-react'

interface Maintenance {
  id: string
  vehicleId: string
  type: string
  scheduledDate: string
  content: string
  cost: number
  completed: boolean
}

export default function MaintenanceRegistry() {
  const [maintenances, setMaintenances] = useState<Maintenance[]>([
    {
      id: 'm1',
      vehicleId: '1',
      type: '정기검사',
      scheduledDate: '2024-01-15',
      content: '6개월 정기점검',
      cost: 50000,
      completed: false,
    },
    {
      id: 'm2',
      vehicleId: '2',
      type: '보험료',
      scheduledDate: '2024-01-01',
      content: '자동차보험료 납부',
      cost: 350000,
      completed: true,
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const [newMaint, setNewMaint] = useState({
    vehicleId: '1',
    type: '정기검사',
    scheduledDate: '',
    content: '',
    cost: '',
  })

  const handleAddMaintenance = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMaint.scheduledDate || !newMaint.content) return

    const maintenance: Maintenance = {
      id: `m${Date.now()}`,
      vehicleId: newMaint.vehicleId,
      type: newMaint.type,
      scheduledDate: newMaint.scheduledDate,
      content: newMaint.content,
      cost: parseInt(newMaint.cost) || 0,
      completed: false,
    }

    setMaintenances([...maintenances, maintenance])
    setNewMaint({
      vehicleId: '1',
      type: '정기검사',
      scheduledDate: '',
      content: '',
      cost: '',
    })
    setShowForm(false)
  }

  const toggleComplete = (id: string) => {
    setMaintenances(
      maintenances.map(m => (m.id === id ? { ...m, completed: !m.completed } : m))
    )
  }

  const pendingCount = maintenances.filter(m => !m.completed).length

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">유지보수 등록</h2>
          <p className="text-gray-500 mt-1">검사, 정비, 보험 등의 일정을 관리하세요</p>
        </div>
        <Button
          className="bg-blue-600 hover:bg-blue-700"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus className="w-4 h-4 mr-2" />
          일정 추가
        </Button>
      </div>

      {/* 통계 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">전체 일정</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{maintenances.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">대기 중</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">{pendingCount}</div>
          </CardContent>
        </Card>
      </div>

      {/* 등록 폼 */}
      {showForm && (
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle>새 일정 추가</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddMaintenance} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">차량</label>
                  <select
                    value={newMaint.vehicleId}
                    onChange={(e) => setNewMaint({ ...newMaint, vehicleId: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="1">아반테</option>
                    <option value="2">싼타페</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">유형</label>
                  <select
                    value={newMaint.type}
                    onChange={(e) => setNewMaint({ ...newMaint, type: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="정기검사">정기검사</option>
                    <option value="정비">정비</option>
                    <option value="보험료">보험료</option>
                    <option value="기타">기타</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">예정일</label>
                <input
                  type="date"
                  value={newMaint.scheduledDate}
                  onChange={(e) => setNewMaint({ ...newMaint, scheduledDate: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">내용</label>
                <input
                  type="text"
                  value={newMaint.content}
                  onChange={(e) => setNewMaint({ ...newMaint, content: e.target.value })}
                  placeholder="예: 6개월 정기점검"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">예상 비용</label>
                <input
                  type="number"
                  value={newMaint.cost}
                  onChange={(e) => setNewMaint({ ...newMaint, cost: e.target.value })}
                  placeholder="원"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="pt-4 flex gap-2">
                <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                  추가하기
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowForm(false)}
                >
                  취소
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* 일정 목록 */}
      <div className="space-y-3">
        {maintenances.length > 0 ? (
          maintenances
            .sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime())
            .map(maint => (
              <Card key={maint.id} className={maint.completed ? 'bg-gray-50 opacity-70' : ''}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => toggleComplete(maint.id)}
                          className={`flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center transition-all ${
                            maint.completed
                              ? 'bg-green-500 border-green-500'
                              : 'border-gray-300 hover:border-green-500'
                          }`}
                        >
                          {maint.completed && <Check className="w-4 h-4 text-white" />}
                        </button>
                        <div>
                          <h3 className={`font-semibold text-lg ${
                            maint.completed ? 'line-through text-gray-500' : 'text-gray-900'
                          }`}>
                            {maint.content}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">
                            {maint.type} • {new Date(maint.scheduledDate).toLocaleDateString('ko-KR')}
                          </p>
                        </div>
                      </div>
                    </div>
                    {maint.cost > 0 && (
                      <div className="text-right ml-4">
                        <p className="font-semibold text-gray-900">₩{maint.cost.toLocaleString()}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
        ) : (
          <Card className="text-center py-12">
            <CardContent>
              <p className="text-gray-500">등록된 유지보수 일정이 없습니다</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
