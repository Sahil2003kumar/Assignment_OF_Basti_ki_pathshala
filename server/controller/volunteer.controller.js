import Education from "../model/user.model.js";

export const form = async(req, res)=>{

    
const{name, email, phone, reason } = req.body;

try {
    
      // Validation
    if (!name || !email || !phone || !reason) {
      return res.status(400).json({ message: "All fields are required" });
    }

      // Check if email already exists
    const existingVolunteer = await Education.findOne({ email });
    if (existingVolunteer) {
      return res.status(400).json({ message: "This email is already registered" });
    }
 const NewUser = await Education.create({ name ,email, phone, reason });

 res.status(200).json({message:"Form has been submitted",NewUser});
} catch (error) {
    res.status(500).json({message:"Internal Server Error", error});
}

 

}