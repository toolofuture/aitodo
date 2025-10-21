import { openai } from '@ai-sdk/openai';
import { generateObject } from 'ai';
import { z } from 'zod';
import { NextRequest, NextResponse } from 'next/server';

// Zod schema for Todo
const todoSchema = z.object({
  title: z.string().describe('일정 제목'),
  description: z.string().optional().describe('상세 설명'),
  date: z.string().describe('날짜 (YYYY-MM-DD 형식 또는 "매주 수요일" 등, TBD 가능)'),
  time: z.string().optional().describe('시간 (HH:MM 형식 또는 HH:MM-HH:MM, TBD 가능)'),
  location: z.string().optional().describe('장소'),
  type: z.enum(['presentation', 'lecture', 'work', 'meeting', 'recurring', 'other'])
    .describe('일정 유형'),
  priority: z.enum(['high', 'medium', 'low']).describe('우선순위'),
  status: z.enum(['pending', 'in_progress', 'completed', 'incomplete_info'])
    .describe('상태 (정보 부족시 incomplete_info)'),
  recurrence: z.enum(['daily', 'weekly', 'monthly', 'none']).optional()
    .describe('반복 주기'),
});

const parseResultSchema = z.object({
  todos: z.array(todoSchema),
  conflicts: z.array(z.object({
    todoTitles: z.array(z.string()),
    message: z.string(),
  })).describe('일정 충돌 사항'),
  suggestions: z.array(z.string()).describe('사용자에게 줄 제안사항'),
});

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { error: 'Invalid input' },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured' },
        { status: 500 }
      );
    }

    // AI로 자연어 파싱
    const result = await generateObject({
      model: openai('gpt-4o'),  // gpt-4o는 structured output 지원
      schema: parseResultSchema,
      prompt: `다음 자연어 텍스트에서 일정 정보를 추출하고 구조화하세요.
      
오늘 날짜는 2025년 10월 21일 화요일입니다.

일정 텍스트:
"""
${text}
"""

지침:
1. 모든 일정을 개별 항목으로 분리
2. 날짜는 YYYY-MM-DD 형식으로 변환 (예: "금요일" → "2025-10-24", "25일 토요일" → "2025-10-25")
3. 시간은 HH:MM 형식으로 변환 (예: "21시" → "21:00", "14-16시" → "14:00-16:00")
4. 정보가 부족하면 status를 "incomplete_info"로 설정하고 date/time을 "TBD"로
5. 반복 일정은 recurrence 필드 설정 (예: "매주 수요일" → weekly)
6. 같은 날짜/시간에 2개 이상 일정이 있으면 conflicts에 추가
7. 우선순위는 발표/미팅은 high, 수업은 medium, 일상은 low
8. type은 내용에 따라 자동 판단 (발표→presentation, 수업→lecture, 업무→work 등)

정확하고 구조화된 결과를 JSON으로 반환하세요.`,
    });

    // ID와 타임스탬프 추가
    const todosWithMeta = result.object.todos.map((todo, index) => ({
      ...todo,
      id: `todo-${Date.now()}-${index}`,
      isRecurring: todo.recurrence !== 'none' && todo.recurrence !== undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }));

    return NextResponse.json({
      success: true,
      data: {
        todos: todosWithMeta,
        conflicts: result.object.conflicts,
        suggestions: result.object.suggestions,
      }
    });

  } catch (error) {
    console.error('Parse schedule error:', error);
    return NextResponse.json(
      { error: 'Failed to parse schedule', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

