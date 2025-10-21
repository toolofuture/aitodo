'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Todo } from '@/types/todo';
import { CalendarIcon, Sparkles, Clock, MapPin, AlertCircle } from 'lucide-react';

export default function Home() {
  const [input, setInput] = useState('');
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [conflicts, setConflicts] = useState<any[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const handleParse = async () => {
    if (!input.trim()) return;

    setLoading(true);
    try {
      const response = await fetch('/api/parse-schedule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input }),
      });

      const result = await response.json();

      if (result.success) {
        setTodos(result.data.todos);
        setConflicts(result.data.conflicts || []);
        setSuggestions(result.data.suggestions || []);
      } else {
        alert('일정 파싱 실패: ' + result.error);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('오류가 발생했습니다');
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'presentation': return '📊';
      case 'lecture': return '📚';
      case 'work': return '💼';
      case 'meeting': return '🤝';
      case 'recurring': return '🔁';
      default: return '📌';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      <div className="container mx-auto p-6 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
            AI Todo Manager
          </h1>
          <p className="text-gray-600 text-lg">자연어로 일정을 입력하면 AI가 자동으로 정리해드려요</p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Panel - AI Input */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                  자연어로 일정 입력하기
                </CardTitle>
                <CardDescription>
                  자유롭게 일정을 설명해주세요. AI가 자동으로 분석하고 정리합니다.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="예: 이번 주 금요일에 AI 서비스 기획 발표를 21시에 줌으로 해. 매주 수요일 13:45에 돌봄학생 인솔..."
                  className="min-h-[150px] text-base"
                />
                <Button 
                  onClick={handleParse} 
                  disabled={loading || !input.trim()}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                  size="lg"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      AI가 분석 중...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      AI로 일정 정리하기
                    </>
                  )}
                </Button>

                {/* Suggestions */}
                {suggestions.length > 0 && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-900 mb-2">💡 AI 제안</h4>
                    <ul className="space-y-1">
                      {suggestions.map((suggestion, idx) => (
                        <li key={idx} className="text-blue-800 text-sm">• {suggestion}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Conflicts */}
                {conflicts.length > 0 && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="font-semibold text-red-900 mb-2 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" />
                      일정 충돌 감지!
                    </h4>
                    <ul className="space-y-1">
                      {conflicts.map((conflict, idx) => (
                        <li key={idx} className="text-red-800 text-sm">• {conflict.message}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Stats */}
          <div className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg">📊 통계</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">전체 일정</span>
                  <Badge variant="outline" className="text-lg font-bold">
                    {todos.length}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">높은 우선순위</span>
                  <Badge className="bg-red-100 text-red-800">
                    {todos.filter(t => t.priority === 'high').length}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">정보 부족</span>
                  <Badge className="bg-yellow-100 text-yellow-800">
                    {todos.filter(t => t.status === 'incomplete_info').length}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">반복 일정</span>
                  <Badge className="bg-blue-100 text-blue-800">
                    {todos.filter(t => t.isRecurring).length}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg bg-gradient-to-br from-purple-100 to-blue-100">
              <CardHeader>
                <CardTitle className="text-lg">💡 사용 팁</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p>• 자유롭게 말하듯이 입력하세요</p>
                <p>• 날짜와 시간을 포함하면 더 정확해요</p>
                <p>• "매주", "매일" 등으로 반복 일정 설정</p>
                <p>• 정보가 부족하면 AI가 알려드려요</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Todo List */}
        {todos.length > 0 && (
          <div className="mt-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5" />
                  정리된 일정 ({todos.length}개)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {todos.map((todo) => (
                    <Card key={todo.id} className="border-l-4 border-l-purple-500 hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-2xl">{getTypeIcon(todo.type)}</span>
                              <h3 className="text-lg font-semibold">{todo.title}</h3>
                              <Badge className={getPriorityColor(todo.priority)}>
                                {todo.priority === 'high' ? '높음' : todo.priority === 'medium' ? '보통' : '낮음'}
                              </Badge>
                              {todo.isRecurring && (
                                <Badge variant="outline" className="bg-blue-50">
                                  🔁 반복
                                </Badge>
                              )}
                              {todo.status === 'incomplete_info' && (
                                <Badge variant="outline" className="bg-yellow-50 text-yellow-700">
                                  ⚠️ 정보 부족
                                </Badge>
                              )}
                            </div>

                            <div className="space-y-1 text-sm text-gray-600">
                              {todo.date && (
                                <div className="flex items-center gap-2">
                                  <CalendarIcon className="w-4 h-4" />
                                  <span>{todo.date}</span>
                                  {todo.time && (
                                    <>
                                      <Clock className="w-4 h-4 ml-2" />
                                      <span>{todo.time}</span>
                                    </>
                                  )}
                                </div>
                              )}
                              {todo.location && (
                                <div className="flex items-center gap-2">
                                  <MapPin className="w-4 h-4" />
                                  <span>{todo.location}</span>
                                </div>
                              )}
                              {todo.description && (
                                <p className="mt-2 text-gray-700">{todo.description}</p>
                              )}
                              {todo.isRecurring && (
                                <div className="mt-2 text-blue-600 font-medium">
                                  🔁 {todo.recurrence === 'daily' ? '매일' : 
                                      todo.recurrence === 'weekly' ? '매주' : 
                                      todo.recurrence === 'monthly' ? '매월' : ''} 반복
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">편집</Button>
                            <Button variant="ghost" size="sm">삭제</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Empty State */}
        {todos.length === 0 && (
          <div className="mt-8 text-center py-12">
            <div className="text-6xl mb-4">📅</div>
            <h3 className="text-2xl font-semibold text-gray-700 mb-2">
              일정을 입력해주세요
            </h3>
            <p className="text-gray-500">
              자연어로 자유롭게 일정을 설명하면 AI가 자동으로 정리해드려요
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
