import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Career from '@/lib/models/Career'
import { verifyToken } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const token = request.headers.get('authorization')?.replace('Bearer ', '')
    if (!token) {
      return NextResponse.json({ error: 'No token provided' }, { status: 401 })
    }

    const decoded = verifyToken(token)

    // Check if user has already submitted an application
    const existingApplication = await Career.findOne({ userId: decoded.userId })
    if (existingApplication) {
      return NextResponse.json({
        error: 'Application already submitted',
        message: 'You have already submitted a career application. You can only submit one application.'
      }, { status: 400 })
    }

    const formData = await request.formData()
    const { fullName, email, whatsapp, position, dateOfBirth, qualifications } = Object.fromEntries(formData)

    // Prepare file data
    const fileData: any = {}

    // Handle profile image
    const profileImage = formData.get('profileImage') as File
    if (profileImage) {
      // In a real implementation, you'd upload to cloud storage
      // For now, we'll just store metadata
      fileData.profileImage = {
        filename: profileImage.name,
        originalName: profileImage.name,
        mimeType: profileImage.type,
        size: profileImage.size,
        url: `/uploads/${profileImage.name}` // Placeholder
      }
    }

    // Handle CV file
    const cvFile = formData.get('cvFile') as File
    if (cvFile) {
      fileData.cvFile = {
        filename: cvFile.name,
        originalName: cvFile.name,
        mimeType: cvFile.type,
        size: cvFile.size,
        url: `/uploads/${cvFile.name}` // Placeholder
      }
    }

    // Handle CNIC file
    const cnicFile = formData.get('cnicFile') as File
    if (cnicFile) {
      fileData.cnicFile = {
        filename: cnicFile.name,
        originalName: cnicFile.name,
        mimeType: cnicFile.type,
        size: cnicFile.size,
        url: `/uploads/${cnicFile.name}` // Placeholder
      }
    }

    // Create new career application
    const careerApplication = new Career({
      fullName,
      email,
      userId: decoded.userId,
      whatsapp,
      position,
      dateOfBirth: new Date(dateOfBirth as string),
      qualifications,
      ...fileData
    })

    await careerApplication.save()

    return NextResponse.json({
      message: 'Career application submitted successfully',
      application: careerApplication
    }, { status: 201 })

  } catch (error) {
    console.error('Career application error:', error)
    return NextResponse.json({
      error: 'Failed to submit application',
      message: (error as Error).message
    }, { status: 500 })
  }
}