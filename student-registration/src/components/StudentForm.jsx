import StudentCard from "./StudentCard";
import React, { useState } from "react";
import "./StudentForm.css";

function StudentForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    gender: "",
  });

  const [errors, setErrors] = useState({});
  const [students, setStudents] = useState([]);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your phone number";
    } else if (!/^\d{10,15}$/.test(formData.phone)) {
      newErrors.phone = "Enter 10 to 15 digits";
    }

    if (!formData.course) {
      newErrors.course = "Please select a course";
    }

    if (!formData.gender) {
      newErrors.gender = "Please select your gender";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setStudents([...students, formData]);

    setFormData({
      name: "",
      email: "",
      phone: "",
      course: "",
      gender: "",
    });
  }

  return (
    <section className="registration-section" id="registration">
      <div className="form-heading">
        <h2>Student Registration</h2>

        <p>
          Fill in your details below and take your first step towards a bright
          future.
        </p>
      </div>

      <div className="form-container">
        <div className="form-side">
          <div className="form-icon">🎓</div>

          <h2>Your Future Starts Here!</h2>

          <p>
            Every great journey begins with a single step. Complete your
            registration and begin yours today.
          </p>

          <div className="side-info">
            <span>✓ Easy Registration</span>
            <span>✓ Simple Process</span>
            <span>✓ Multiple Courses</span>
          </div>
        </div>

        <form className="student-form" onSubmit={handleSubmit}>
          <h2>Personal Information</h2>

          <p className="form-subtitle">
            Please provide your correct information.
          </p>

          <div className="form-group">
            <label>Full Name</label>

            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
            />

            {errors.name && <small>{errors.name}</small>}
          </div>

          <div className="form-group">
            <label>Email Address</label>

            <input
              type="email"
              name="email"
              placeholder="example@gmail.com"
              value={formData.email}
              onChange={handleChange}
            />

            {errors.email && <small>{errors.email}</small>}
          </div>

          <div className="form-group">
            <label>Phone Number</label>

            <input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
            />

            {errors.phone && <small>{errors.phone}</small>}
          </div>

          <div className="form-group">
            <label>Select Course</label>

            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
            >
              <option value="">Choose your course</option>
              <option value="Information Technology">
                Information Technology
              </option>
              <option value="Computer Science">Web development</option>
              <option value="Cyber Security">Cyber Security</option>
              <option value="Data Analytics">Data Analytics</option>
            </select>

            {errors.course && <small>{errors.course}</small>}
          </div>

          <div className="form-group">
            <label>Gender</label>

            <div className="gender-options">
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={formData.gender === "Male"}
                  onChange={handleChange}
                />
                Male
              </label>

              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={formData.gender === "Female"}
                  onChange={handleChange}
                />
                Female
              </label>
            </div>

            {errors.gender && <small>{errors.gender}</small>}
          </div>

          <button type="submit" className="submit-btn">
            Submit Registration →
          </button>
        </form>
      </div>

      <div className="students-section" id="students">
        <h2>Registered Students</h2>

        <div className="students-grid">
          {students.map((student, index) => (
            <StudentCard
              key={index}
              student={student}
              onDelete={() => {
                setStudents(students.filter((item, i) => i !== index));
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default StudentForm;
