import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Career from '@/lib/models/Career'
import User from '@/lib/models/User'
import { verifyToken } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const token = request.headers.get('authorization')?.replace('Bearer ', '')
    if (!token) {
      return NextResponse.json({ error: 'No token provided' }, { status: 401 })
    }

    const decoded = verifyToken(token)

    // Check if user is admin
    const user = await User.findById(decoded.userId)
    if (user?.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 })
    }

    const applications = await Career.find().sort({ appliedDate: -1 })
    return NextResponse.json({ applications })

  } catch (error) {
    console.error('Career applications fetch error:', error)
    return NextResponse.json({
      error: 'Failed to fetch applications',
      message: (error as Error).message
    }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    await connectDB()

    const token = request.headers.get('authorization')?.replace('Bearer ', '')
    if (!token) {
      return NextResponse.json({ error: 'No token provided' }, { status: 401 })
    }

    const decoded = verifyToken(token)

    // Check if user is admin
    const user = await User.findById(decoded.userId)
    if (user?.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 })
    }

    const { id, status, notes } = await request.json()
    const application = await Career.findByIdAndUpdate(
      id,
      { status, notes, reviewedDate: new Date() },
      { new: true }
    )

    if (!application) {
      return NextResponse.json({ error: 'Application not found' }, { status: 404 })
    }

    return NextResponse.json({
      message: 'Application updated successfully',
      application
    })

  } catch (error) {
    console.error('Application update error:', error)
    return NextResponse.json({
      error: 'Failed to update application',
      message: (error as Error).message
    }, { status: 500 })
  }
}