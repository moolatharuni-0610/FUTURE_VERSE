const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    cgpa: {
        type: Number,
        required: true
    },

    interest: {
        type: String,
        required: true
    },

    skills: {
        type: [String]
    },

    careerPrediction: {
        type: String
    },

    readinessScore: {
        type: Number
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model(
    "Student",
    studentSchema
);