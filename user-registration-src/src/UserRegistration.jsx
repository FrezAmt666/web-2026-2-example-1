import { useState } from 'react'
import './UserRegistration.css'

const DEPARTMENT_POSITIONS = {
  Accounting: ['Accountant', 'Auditor', 'Financial Analyst', 'Tax Specialist'],
  IT: ['Software Developer', 'System Administrator', 'Network Engineer', 'IT Support'],
  Marketing: ['Marketing Specialist', 'Content Creator', 'SEO Analyst', 'Brand Manager'],
  'Human Resources': ['HR Officer', 'Recruiter', 'Training Coordinator', 'Payroll Specialist'],
}

const DEPARTMENTS = Object.keys(DEPARTMENT_POSITIONS)

const GENDER_OPTIONS = [
  { label: 'Male', value: 'male' },
  { label: 'Female', value: 'female' },
  { label: 'Others', value: 'others' },
]

const HOBBY_OPTIONS = [
  { label: 'Music', value: 'music' },
  { label: 'Movies', value: 'movie' },
  { label: 'Plastic Model', value: 'plastic model' },
]

const INITIAL_FORM = {
  username: '',
  firstname: '',
  lastname: '',
  gender: 'male',
  hobbies: [],
  department: 'Accounting',
  jobPosition: DEPARTMENT_POSITIONS.Accounting[0],
}

function UserRegistration() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [submittedData, setSubmittedData] = useState(null)

  const availablePositions = DEPARTMENT_POSITIONS[formData.department] || []

  function handleInputChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  function handleDepartmentChange(e) {
    const selectedDept = e.target.value
    const positions = DEPARTMENT_POSITIONS[selectedDept] || []
    setFormData((prev) => ({
      ...prev,
      department: selectedDept,
      jobPosition: positions[0] || '',
    }))
  }

  function handleHobbyChange(e) {
    const { value, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      hobbies: checked
        ? [...prev.hobbies, value]
        : prev.hobbies.filter((item) => item !== value),
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmittedData({ ...formData })
  }

  function handleReset() {
    setFormData(INITIAL_FORM)
    setSubmittedData(null)
  }

  return (
    <div className="page-wrapper">
      <div className="registration-card">
        <h2 className="card-heading">User Registration</h2>
        <hr className="divider" />

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label htmlFor="username" className="form-label">
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              className="text-input"
              placeholder="johndoe"
              value={formData.username}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-row">
            <label htmlFor="firstname" className="form-label">
              Firstname
            </label>
            <input
              id="firstname"
              name="firstname"
              type="text"
              className="text-input"
              placeholder="John"
              value={formData.firstname}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-row">
            <label htmlFor="lastname" className="form-label">
              Lastname
            </label>
            <input
              id="lastname"
              name="lastname"
              type="text"
              className="text-input"
              placeholder="Doe"
              value={formData.lastname}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-row">
            <span className="form-label">Gender</span>
            <div className="option-group">
              {GENDER_OPTIONS.map((option) => (
                <label key={option.value} className="option-item">
                  <input
                    type="radio"
                    name="gender"
                    value={option.value}
                    checked={formData.gender === option.value}
                    onChange={handleInputChange}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-row">
            <span className="form-label">Hobbies</span>
            <div className="option-group">
              {HOBBY_OPTIONS.map((option) => (
                <label key={option.value} className="option-item">
                  <input
                    type="checkbox"
                    name="hobbies"
                    value={option.value}
                    checked={formData.hobbies.includes(option.value)}
                    onChange={handleHobbyChange}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-row">
            <label htmlFor="department" className="form-label">
              Department
            </label>
            <select
              id="department"
              name="department"
              className="select-input"
              value={formData.department}
              onChange={handleDepartmentChange}
            >
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <label htmlFor="jobPosition" className="form-label">
              Job Position
            </label>
            <select
              id="jobPosition"
              name="jobPosition"
              className="select-input"
              value={formData.jobPosition}
              onChange={handleInputChange}
            >
              {availablePositions.map((position) => (
                <option key={position} value={position}>
                  {position}
                </option>
              ))}
            </select>
          </div>

          <hr className="divider" />

          <div className="button-group">
            <button type="button" className="btn-reset" onClick={handleReset}>
              Reset
            </button>
            <button type="submit" className="btn-submit">
              Submit
            </button>
          </div>
        </form>

        {submittedData && (
          <div className="submitted-section">
            <div className="result-row">
              <span className="result-label">Username</span>
              <span className="result-value">{submittedData.username || '-'}</span>
            </div>
            <div className="result-row">
              <span className="result-label">Firstname</span>
              <span className="result-value">{submittedData.firstname || '-'}</span>
            </div>
            <div className="result-row">
              <span className="result-label">Lastname</span>
              <span className="result-value">{submittedData.lastname || '-'}</span>
            </div>
            <div className="result-row">
              <span className="result-label">Hobbies</span>
              <span className="result-value">
                {submittedData.hobbies.length > 0
                  ? submittedData.hobbies.join(', ')
                  : 'None'}
              </span>
            </div>
            <div className="result-row">
              <span className="result-label">Gender</span>
              <span className="result-value">{submittedData.gender}</span>
            </div>
            <div className="result-row">
              <span className="result-label">Department</span>
              <span className="result-value">{submittedData.department}</span>
            </div>
            <div className="result-row">
              <span className="result-label">Job</span>
              <span className="result-value">{submittedData.jobPosition}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default UserRegistration
