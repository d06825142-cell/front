import mongoose from 'mongoose'

const careerSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Full name is required'],
    trim: true,
    maxlength: [100, 'Full name cannot be more than 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    validate: {
      validator: function(email: string) {
        return /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email)
      },
      message: 'Please enter a valid email'
    }
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  whatsapp: {
    type: String,
    required: [true, 'WhatsApp number is required'],
    trim: true
  },
  position: {
    type: String,
    required: [true, 'Position is required'],
    trim: true,
    maxlength: [100, 'Position cannot be more than 100 characters']
  },
  dateOfBirth: {
    type: Date,
    required: [true, 'Date of birth is required']
  },
  qualifications: {
    type: String,
    required: [true, 'Qualifications are required'],
    trim: true,
    maxlength: [500, 'Qualifications cannot be more than 500 characters']
  },
  profileImage: {
    filename: String,
    originalName: String,
    mimeType: String,
    size: Number,
    url: String
  },
  cvFile: {
    filename: String,
    originalName: String,
    mimeType: String,
    size: Number,
    url: String
  },
  cnicFile: {
    filename: String,
    originalName: String,
    mimeType: String,
    size: Number,
    url: String
  },
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'interviewed', 'accepted', 'rejected'],
    default: 'pending'
  },
  appliedDate: {
    type: Date,
    default: Date.now
  },
  reviewedDate: {
    type: Date
  },
  notes: {
    type: String,
    trim: true,
    maxlength: [1000, 'Notes cannot be more than 1000 characters']
  }
})

// Index for better query performance
careerSchema.index({ email: 1 })
careerSchema.index({ position: 1 })
careerSchema.index({ status: 1 })
careerSchema.index({ appliedDate: -1 })

// Virtual for formatted applied date
careerSchema.virtual('formattedAppliedDate').get(function() {
  return this.appliedDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})

// Ensure virtual fields are serialized
careerSchema.set('toJSON', { virtuals: true })
careerSchema.set('toObject', { virtuals: true })

export default mongoose.models.Career || mongoose.model('Career', careerSchema)