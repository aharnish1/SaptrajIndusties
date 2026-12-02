const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true,
    maxlength: [200, 'Project title cannot exceed 200 characters']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    trim: true
  },
  client: {
    type: String,
    trim: true,
    maxlength: [100, 'Client name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Project description is required'],
    trim: true,
    maxlength: [5000, 'Description cannot exceed 1000 characters']
  },
  technologies: [{
    type: String,
    trim: true
  }],
  location: {
    type: String,
    trim: true,
    maxlength: [200, 'Location cannot exceed 200 characters']
  },
  completionDate: {
    type: Date,
    default: null
  },
  images: [{
    type: String,
    trim: true
  }],
  image: {
    type: String,
    default: '',
    trim: true
  },
  status: {
    type: String,
    enum: ['Active', 'Completed', 'In Progress', 'On Hold'],
    default: 'Active'
  },
  featured: {
    type: Boolean,
    default: false
  },
  metadata: {
    type: [
      {
        type: {
          type: String,
          enum: ['text', 'image', 'link'],
          default: 'text'
        },
        heading: {
          type: String,
          trim: true,
          default: ''
        },
        content: {
          type: String,
          trim: true,
          default: ''
        },
        image: {
          type: String,
          trim: true,
          default: ''
        },
        caption: {
          type: String,
          trim: true,
          default: ''
        },
        url: {
          type: String,
          trim: true,
          default: ''
        },
        label: {
          type: String,
          trim: true,
          default: ''
        },
        description: {
          type: String,
          trim: true,
          default: ''
        }
      }
    ],
    default: []
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// SEARCH INDEXES
projectSchema.index({
  title: 'text',
  description: 'text'
});

projectSchema.index({
  category: 1
});

projectSchema.index({
  status: 1
});

projectSchema.index({
  featured: 1
});

projectSchema.index({
  client: 1
});

// Virtual for project ID
projectSchema.virtual('id').get(function() {
  return this._id.toHexString();
});

module.exports = mongoose.model('Project', projectSchema);
