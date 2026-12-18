import Project from '../models/Project.js';

export async function listProjects(req, res, next) {
  try {
    const projects = await Project.find()
      .select('-_id -__v -createdAt -updatedAt')
      .sort({ order: 1 });

    return res.status(200).json({ success: true, data: projects });
  } catch (error) {
    return next(error);
  }
}
