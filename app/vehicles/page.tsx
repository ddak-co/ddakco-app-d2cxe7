'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, MapPin } from 'lucide-react'
import Link from 'next/link'

interface Vehicle {
  id: string
  name: string
  type: string
  plate: string
  purchaseDate: string
  displacement: string
  fuelType: string
}

export default function VehicleList() {
  const [vehicles] = useState<Vehicle[]>([
    {
      id: '1',
      name: '아반테',
      type: '소형 세단',
      plate: '12가3456',
      purchaseDate: '2020-06-15',
      displacement: '1600cc',
      fuelType: '휘발유',
    },
    {
      id: '2',
      name: '싼타페',
      type: 'SUV',
      plate: '34나5678',
      purchaseDate: '2021-03-20',
      displacement: '2000cc',
      fuelType: '가솔린',
    },
  ])

  const [selectedId, setSelectedId] = useState<string | null>(null)

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">차량 목록</h2>
          <p className="text-gray-500 mt-1">보유 차량을 확인하고 관리하세요</p>
        </div>
        <Link href="/vehicles/add">
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            차량 추가
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {vehicles.map((vehicle) => (
          <Card
            key={vehicle.id}
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedId === vehicle.id ? 'ring-2 ring-blue-500' : ''
            }`}
            onClick={() => setSelectedId(selectedId === vehicle.id ? null : vehicle.id)}
          >
            <CardHeader>
              <CardTitle className="text-xl">{vehicle.name}</CardTitle>
              <CardDescription>{vehicle.type}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="font-mono text-gray-700">{vehicle.plate}</span>
                </div>
                <p className="text-gray-600">구매일: {new Date(vehicle.purchaseDate).toLocaleDateString('ko-KR')}</p>
                <p className="text-gray-600">배기량: {vehicle.displacement}</p>
                <p className="text-gray-600">연료: {vehicle.fuelType}</p>
              </div>
              {selectedId === vehicle.id && (
                <div className="pt-2 border-t mt-4 space-y-2">
                  <Link href={`/vehicles/${vehicle.id}`}>
                    <Button variant="outline" className="w-full">상세 정보 보기</Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {vehicles.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <p className="text-gray-500 mb-4">등록된 차량이 없습니다</p>
            <Link href="/vehicles/add">
              <Button className="bg-blue-600 hover:bg-blue-700">
                첫 차량 등록하기
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
