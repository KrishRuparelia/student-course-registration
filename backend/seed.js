const mongoose = require('mongoose');
const Course = require('./models/Course');

mongoose.connect('mongodb://localhost:27017/studentcourses')
  .then(async () => {
    console.log('Seeding courses...');
    
    await Course.deleteMany({});
    
    const sampleCourses = [
      { code: 'CS101', name: 'Intro to Computer Science', description: 'Programming fundamentals', credits: 3 },
      { code: 'MATH201', name: 'Calculus I', description: 'Limits and derivatives', credits: 4 },
      { code: 'ENG102', name: 'English Composition', description: 'Writing skills', credits: 3 },
      { code: 'PHYS101', name: 'Physics I', description: 'Mechanics and waves', credits: 4 }
    ];
    
    await Course.insertMany(sampleCourses);
    console.log('Sample courses added!');
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
