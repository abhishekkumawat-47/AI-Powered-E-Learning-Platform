const mongoose = require('mongoose');

const Joi = require('joi');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        minlength: [2, 'Name must be at least 2 characters long'],
        maxlength: [50, 'Name cannot exceed 50 characters'],
        trim: true // Add trimming,
        
    },
    age: {
        type: Number,
        required: [true, 'Age is required'],
        min: [15, 'Age must be at least 15 years old'],
        max: [120, 'Age cannot exceed 120 years old']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        match: [/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/, 'Please enter a valid email address'],
        unique: true
    },
    contact: {
        type: Number,
        required: [true, 'Contact number is required'],
        min: [1000000000, 'Minimum value: 1 billion'],
        max: [9999999999, 'Maximum value: 9 billion'],
        unique:true
    },
    password: {
        type: String,   
        required: [true, 'Password is required'],
        minlength: [8, 'Password must be at least 8 characters long'],
        maxlength: [128, 'Password cannot exceed 128 characters'],
      //  match: [/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character']
    },
      role: {
        type: String,
        default: "user",
      },
      mainrole: {
        type: String,
        default: "user",
      },
      subscription: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Courses",
        }
    ]     
    
});


function validateModel(data){
        const schema = Joi.object({
            name: Joi.string()
                .min(2)
                .max(50)
                .required()
                .trim(),
        
            age: Joi.number()
                .integer()
                .min(15)
                .max(120)
                .required(),
        
            email: Joi.string()
                .email({minDomainSegments:2 , tlds: { allow: ['com' , 'net'] } })
                .required(),
        
            contact: Joi.number()
                .integer()
                .min(1000000000)
                .max(9999999999)
                .required(),

            password: Joi.string()
               // .pattern( RegExp(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/))
                .min(8)
                .max(128)
                .required()
            })
            .messages({
                "any.required": "All fields are required",
                "string.min": "Name must be at least 2 characters long",
                "string.max": "Name cannot exceed 50 characters",
                "number.integer": "Age must be a whole number",
                "number.min": "Age must be at least 15 years old",
                "number.max": "Age cannot exceed 120 years old",
                "string.email": "Please enter a valid email address",
                "number.min": "Contact number must be at least 1 billion",
                "number.max": "Contact number cannot exceed 9 billion",
                "string.pattern.base": "Email must be unique",
                "number.pattern.base": "Contact number must be unique",
                //"string.pattern.base": "Password must contain at least one lowercase letter, one uppercase letter, one digit, and one special character",
                "string.min": "Password must be at least 8 characters long",
                "string.max": "Password cannot exceed 128 characters"
            })

        let {error} = schema.validate(data);
        return error;
}

module.exports.userModel = mongoose.model('User', userSchema);
module.exports.validateModel = validateModel;