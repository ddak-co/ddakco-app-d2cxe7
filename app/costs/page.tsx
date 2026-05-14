'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

interface Cost {
  id: string
  vehicleId: string
  category: string
  amount: number
  date: string
  memo: string
}

const CATEGORIES = ['연료비', '수리비', '보험료', '등록금', '유지비', '기타']

export default function CostManagement() {
  const [costs, setCosts] = useState<Cost[]>([
    { id: 'c1', vehicleId: '1', category: '연료비', amount: 45000, date: '2024-01-10', memo: '급유' },
    { id: 'c2', vehicleId: '1', category: '수리비', amount: 120000, date: '2024-01-08', memo: '타이어 교체' },
    { id: 'c3', vehicleId: '2', category: '보험료', amount: 350000, date: '2024-01-01', memo: '자동차보험' },
    { id: 'c4', vehicleId: '1', category: '연료비', amount: 50000, date: '2024-01-05', memo: '급유' },
  ])

  const [showForm, setShowForm] = useState(false)
  const [newCost, setNewCost] = useState({
    vehicleId: '1',
    category: '연료비',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    memo: '',
  })

  const handleAddCost = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newCost.amount || !newCost.date) return

    const cost: Cost = {
      id: `c${Date.now()}`,
      vehicleId: newCost.vehicleId,
      category: newCost.category,
      amount: parseInt(newCost.amount),
      date: newCost.date,
      memo: newCost.memo,
    }

    setCosts([...costs, cost])
    setNewCost({
      vehicleId: '1',
      category: '연료비',
      amount: '',
      date: new Date().toISOString().split('T')[0],
      memo: '',
    })
    setShowForm(false)
  }

  const totalCost = costs.reduce((sum, c) => sum + c.amount, 0)
  const categorySummary = CATEGORIES.map(cat => ({
    category: cat,
    amount: costs.filter(c => c.category === cat).reduce((sum, c) => sum + c.amount, 0),
  })).filter(item => item.amount > 0)

  const monthlyData: Record<string, number> = {}
  costs.forEach(c => {
    const month = c.date.substring(0, 7)
    monthlyData[month] = (monthlyData[month] || 0) + c.amount
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">비용 관리</h2>
          <p className="text-gray-500 mt-1">월별/연별 비용을 입력하고 분석하세요</p>
        </div>
        <Button
          className="bg-blue-600 hover:bg-blue-700"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus className="w-4 h-4 mr-2" />
          비용 추가
        </Button>
      </div>

      {/* 통계 */}
      <Card>
        <CardHeader>
          <CardTitle>총 비용 현황</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-blue-600">
            ₩{totalCost.toLocaleString()}
          </div>
          <p className="text-gray-600 mt-2">{costs.length}건 기록</p>
        </CardContent>
      </Card>

      {/* 등록 폼 */}
      {showForm && (
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle>새 비용 추가</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddCost} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">차량</label>
                  <select
                    value={newCost.vehicleId}
                    onChange={(e) => setNewCost({ ...newCost, vehicleId: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="1">아반테</option>
                    <option value="2">싼타페</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">카테고리</label>
                  <select
                    value={newCost.category}
                    onChange={(e) => setNewCost({ ...newCost, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">금액</label>
                  <input
                    type="number"
                    value={newCost.amount}
                    onChange={(e) => setNewCost({ ...newCost, amount: e.target.value })}
                    placeholder="원"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">발생일</label>
                  <input
                    type="date"
                    value={newCost.date}
                    onChange={(e) => setNewCost({ ...newCost, date: e.target.value })}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">메모</label>
                <input
                  type="text"
                  value={newCost.memo}
                  onChange={(e) => setNewCost({ ...