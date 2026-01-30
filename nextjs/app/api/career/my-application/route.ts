import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Career from '@/lib/models/Career'
import { verifyToken } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const token = request.headers.get('authorization')?.replace('Bearer ', '')
    if (!token) {
      return NextResponse.json({ error: 'No token provided' }, { status: 401 })
    }

    const decoded = verifyToken(token)
    const application = await Career.findOne({ userId: decoded.userId })

    if (application) {
      return NextResponse.json({ application })
    } else {
      return NextResponse.json({ application: null })
    }

  } catch (error) {
    console.error('Career application fetch error:', error)
    return NextResponse.json({
      error: 'Failed to fetch application',
      message: (error as Error).message
    }, { status: 500 })
  }
}