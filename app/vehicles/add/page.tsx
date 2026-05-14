'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { Check } from 'lucide-react'

export default function AddVehicle() {
  const router = useRouter()
  const [showSuccess, setShowSuccess] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    plate: '',
    purchaseDate: '',
    displacement: '',
    fuelType: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.currentTarget
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setShowSuccess(true)
    setTimeout(() => {
      router.push('/vehicles')
    }, 2000)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900">차량 등록</h2>
        <p className="text-gray-500 mt-1">새로운 차량의 기본정보를 입력하세요</p>
      </div>

      {showSuccess && (
        <Card className="mb-6 bg-green-50 border-green-200">
          <CardContent className="pt-6 flex items-center gap-3">
            <Check className="w-5 h-5 text-green-600" />
            <p className="text-green-700">차량이 등록되었습니다. 목록으로 이동 중...</p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>기본정보</CardTitle>
          <CardDescription>차량의 필수 정보를 입력해주세요</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">차명</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="예: 아반테"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">차종</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">선택해주세요</option>
                <option value="소형 세단">소형 세단</option>
                <option value="중형 세단">중형 세단</option>
                <option value="대형 세단">대형 세단"></option>
                <option value="SUV">SUV</option>
                <option value="해치백">해치백</option>
                <option value="스포츠카">스포츠카</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">번호판</label>
              <input
                type="text"
                name="plate"
                value={formData.plate}
                onChange={handleChange}
                placeholder="예: 12가3456"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">구매일</label>
              <input
                type="date"
                name="purchaseDate"
                value={formData.purchaseDate}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">배기량</label>
              <input
                type="text"
                name="displacement"
                value={formData.displacement}
                onChange={handleChange}
                placeholder="예: 1600cc"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">연료타입</label>
              <select
                name="fuelType"
                value={formData.fuelType}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">선택해주세요</option>
                <option value="휘발유">휘발유</option>
                <option value="경유">경유</option>
                <option value="가솔린">가솔린</option>
                <option value="LPG">LPG</option>
                <option value="전기">전기</option>
                <option value="하이브리드">하이브리드</option>
              </select>
            </div>

            <div className="pt-4 flex gap-2">
              <Button
                type="submit"
                disabled={!formData.name || !formData.type || !formData.plate || !formData.purchaseDate}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300"
              >
                등록하기
              </Button>
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => router.back()}
              >
                취소
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
