import React, { useState } from 'react';

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    gender: '',
    country: '',
    skills: [],
    agree: false,
  });

  const skillsList = ['React', 'JavaScript', 'Node', 'CSS'];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === 'checkbox' && name === 'skills') {
      setFormData((prev) => ({
        ...prev,
        skills: checked
          ? [...prev.skills, value]
          : prev.skills.filter((item) => item !== value),
      }));
    } else if (type === 'checkbox') {
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Data:', formData);
    alert('Form submitted! Check console');
  };

  return (
    <div className="max-w-md mx-auto p-6 space-y-4">
      <h2 className="text-xl font-semibold">All-in-One Form</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Text Input */}
        <div>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="border w-full p-2 rounded"
            placeholder="Enter name"
          />
        </div>

        {/* Radio Buttons */}
        <div>
          <label className="block mb-1">Gender</label>
          <label className="mr-4">
            <input
              type="radio"
              name="gender"
              value="Male"
              onChange={handleChange}
            />{' '}
            Male
          </label>
          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              onChange={handleChange}
            />{' '}
            Female
          </label>
        </div>

        {/* Dropdown */}
        <div>
          <label>Country</label>
          <select
            name="country"
            value={formData.country}
            onChange={handleChange}
            className="border w-full p-2 rounded"
          >
            <option value="">Select Country</option>
            <option value="India">India</option>
            <option value="USA">USA</option>
            <option value="UK">UK</option>
          </select>
        </div>

        {/* Multiple Checkboxes */}
        <div>
          <label className="block mb-1">Skills</label>
          {skillsList.map((skill) => (
            <label key={skill} className="block">
              <input
                type="checkbox"
                name="skills"
                value={skill}
                onChange={handleChange}
              />{' '}
              {skill}
            </label>
          ))}
        </div>

        {/* Single Checkbox */}
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
          />
          I agree to terms
        </label>

        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
