
// const appointmentSchema = new mongoose.Schema({
  //     patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  //     doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, 
  //     date: { type: Date, required: true },
  //     reason: String,
  //     status: { type: String, default: 'Scheduled' }
  // }, { timestamps: true });
  
  

  
  
  
  
  
  
  
  
  
  
  // const appointmentSchema = new mongoose.Schema({
    //     patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    //     doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, 
    //     // --- YE FIELD ADD KAREIN ---
    //     bookedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, 
    //     date: { type: Date, required: true },
    //     reason: String,
    //     status: { type: String, default: 'Scheduled' }
    // }, { timestamps: true });
    // export default mongoose.model('Appointment', appointmentSchema);
    
    
    
    
    
    // const appointmentSchema = new mongoose.Schema({
      //   patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
      //   doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
      //   bookedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      //   date: { type: Date, required: true },
      //   reason: String,
      //   status: { type: String, default: 'Scheduled' }
      // }, { timestamps: true });
      
      // const Appointment = mongoose.models.Appointment || mongoose.model('Appointment', appointmentSchema);
      
      // export default Appointment;
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  bookedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: { type: Date, required: true },
  reason: String,
  status: { 
    type: String, 
    enum: ['Scheduled', 'Completed', 'Cancelled'], 
    default: 'Scheduled' 
  },
  // Nayi field: Taake pata chale AI prescription di ja chuki hai
  isPrescribed: { 
    type: Boolean, 
    default: false 
  }
}, { timestamps: true });

const Appointment = mongoose.models.Appointment || mongoose.model('Appointment', appointmentSchema);
export default Appointment;