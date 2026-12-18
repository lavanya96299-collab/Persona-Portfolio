import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    shortDescription: { type: String, required: true, trim: true },
    technologies: { type: [String], default: [] },
    githubUrl: { type: String, required: true, trim: true },
    highlights: { type: [String], default: [] },
    architectureNote: { type: String, required: true, trim: true },
    order: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

const Project = mongoose.model('Project', projectSchema);

export default Project;
