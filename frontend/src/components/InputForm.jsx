import React, { useState } from 'react';
import LoadingSpinner from './LoadingSpinner.jsx';

const CROP_TYPES = ['wheat', 'rice', 'corn', 'soybean', 'cotton'];
const REGIONS = ['north', 'south', 'east', 'west', 'central'];

const initialFormData = {
  crop_type: '',
  soil_moisture: '',
  soil_ph: '',
  temperature: '',
  humidity: '',
  rainfall: '',
  region: '',
};

const validationRules = {
  soil_moisture: { min: 0, max: 100, label: 'Soil Moisture' },
  soil_ph: { min: 4, max: 9, label: 'Soil pH' },
  temperature: { min: 0, max: 50, label: 'Temperature' },
  humidity: { min: 0, max: 100, label: 'Humidity' },
  rainfall: { min: 0, max: 300, label: 'Rainfall' },
};

const formStyle = {
  backgroundColor: '#ffffff',
  borderRadius: '16px',
  padding: '32px',
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  height: 'fit-content',
};

const headerStyle = {
  marginBottom: '24px',
};

const titleStyle = {
  fontSize: '20px',
  fontWeight: '700',
  color: '#1f2937',
  marginBottom: '8px',
};

const subtitleStyle = {
  fontSize: '14px',
  color: '#6b7280',
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '16px',
};

const fullWidthStyle = {
  gridColumn: '1 / -1',
};

const fieldStyle = {
  marginBottom: '0',
};

const labelStyle = {
  display: 'block',
  marginBottom: '6px',
  fontWeight: '500',
  color: '#374151',
  fontSize: '13px',
};

const inputStyle = {
  width: '100%',
  padding: '12px 14px',
  border: '1px solid #e5e7eb',
  borderRadius: '10px',
  fontSize: '14px',
  boxSizing: 'border-box',
  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
  outline: 'none',
  backgroundColor: '#fafafa',
};

const inputErrorStyle = {
  ...inputStyle,
  borderColor: '#ef4444',
  backgroundColor: '#fef2f2',
};

const selectStyle = {
  ...inputStyle,
  cursor: 'pointer',
};

const selectErrorStyle = {
  ...selectStyle,
  borderColor: '#ef4444',
  backgroundColor: '#fef2f2',
};

const errorStyle = {
  color: '#ef4444',
  fontSize: '11px',
  marginTop: '4px',
};

const buttonStyle = {
  width: '100%',
  padding: '14px',
  backgroundColor: '#2563eb',
  color: '#ffffff',
  border: 'none',
  borderRadius: '10px',
  fontSize: '15px',
  fontWeight: '600',
  cursor: 'pointer',
  marginTop: '24px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  transition: 'background-color 0.2s ease, transform 0.1s ease',
};

const buttonDisabledStyle = {
  ...buttonStyle,
  backgroundColor: '#93c5fd',
  cursor: 'not-allowed',
};

const apiErrorStyle = {
  backgroundColor: '#fef2f2',
  border: '1px solid #fecaca',
  borderRadius: '10px',
  padding: '12px 16px',
  marginBottom: '20px',
  color: '#dc2626',
  fontSize: '13px',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
};

export default function InputForm({ onSubmit, isLoading, apiError }) {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.crop_type) {
      newErrors.crop_type = 'Required';
    }

    if (!formData.region) {
      newErrors.region = 'Required';
    }

    Object.entries(validationRules).forEach(([field, rule]) => {
      const value = formData[field];
      if (value === '') {
        newErrors[field] = 'Required';
      } else {
        const numValue = Number(value);
        if (isNaN(numValue)) {
          newErrors[field] = 'Must be a number';
        } else if (numValue < rule.min || numValue > rule.max) {
          newErrors[field] = `${rule.min}–${rule.max}`;
        }
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    const payload = {
      crop_type: formData.crop_type,
      soil_moisture: Number(formData.soil_moisture),
      soil_ph: Number(formData.soil_ph),
      temperature: Number(formData.temperature),
      humidity: Number(formData.humidity),
      rainfall: Number(formData.rainfall),
      region: formData.region,
    };

    onSubmit(payload);
  };

  return (
    <form style={formStyle} onSubmit={handleSubmit}>
      <div style={headerStyle}>
        <h2 style={titleStyle}>Crop Parameters</h2>
        <p style={subtitleStyle}>Enter field conditions for prediction</p>
      </div>

      {apiError && (
        <div style={apiErrorStyle}>
          <span>⚠️</span>
          {apiError}
        </div>
      )}

      <div style={gridStyle}>
        <div style={{ ...fieldStyle, ...fullWidthStyle }}>
          <label style={labelStyle}>Crop Type</label>
          <select
            name="crop_type"
            value={formData.crop_type}
            onChange={handleChange}
            style={errors.crop_type ? selectErrorStyle : selectStyle}
            disabled={isLoading}
          >
            <option value="">Select crop</option>
            {CROP_TYPES.map((crop) => (
              <option key={crop} value={crop}>
                {crop.charAt(0).toUpperCase() + crop.slice(1)}
              </option>
            ))}
          </select>
          {errors.crop_type && <div style={errorStyle}>{errors.crop_type}</div>}
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Soil Moisture (%)</label>
          <input
            type="number"
            name="soil_moisture"
            value={formData.soil_moisture}
            onChange={handleChange}
            style={errors.soil_moisture ? inputErrorStyle : inputStyle}
            placeholder="0–100"
            disabled={isLoading}
          />
          {errors.soil_moisture && <div style={errorStyle}>{errors.soil_moisture}</div>}
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Soil pH</label>
          <input
            type="number"
            name="soil_ph"
            value={formData.soil_ph}
            onChange={handleChange}
            style={errors.soil_ph ? inputErrorStyle : inputStyle}
            placeholder="4–9"
            step="0.1"
            disabled={isLoading}
          />
          {errors.soil_ph && <div style={errorStyle}>{errors.soil_ph}</div>}
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Temperature (°C)</label>
          <input
            type="number"
            name="temperature"
            value={formData.temperature}
            onChange={handleChange}
            style={errors.temperature ? inputErrorStyle : inputStyle}
            placeholder="0–50"
            disabled={isLoading}
          />
          {errors.temperature && <div style={errorStyle}>{errors.temperature}</div>}
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Humidity (%)</label>
          <input
            type="number"
            name="humidity"
            value={formData.humidity}
            onChange={handleChange}
            style={errors.humidity ? inputErrorStyle : inputStyle}
            placeholder="0–100"
            disabled={isLoading}
          />
          {errors.humidity && <div style={errorStyle}>{errors.humidity}</div>}
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Rainfall (mm)</label>
          <input
            type="number"
            name="rainfall"
            value={formData.rainfall}
            onChange={handleChange}
            style={errors.rainfall ? inputErrorStyle : inputStyle}
            placeholder="0–300"
            disabled={isLoading}
          />
          {errors.rainfall && <div style={errorStyle}>{errors.rainfall}</div>}
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Region</label>
          <select
            name="region"
            value={formData.region}
            onChange={handleChange}
            style={errors.region ? selectErrorStyle : selectStyle}
            disabled={isLoading}
          >
            <option value="">Select region</option>
            {REGIONS.map((region) => (
              <option key={region} value={region}>
                {region.charAt(0).toUpperCase() + region.slice(1)}
              </option>
            ))}
          </select>
          {errors.region && <div style={errorStyle}>{errors.region}</div>}
        </div>
      </div>

      <button
        type="submit"
        style={isLoading ? buttonDisabledStyle : buttonStyle}
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <LoadingSpinner size="small" />
            Processing...
          </>
        ) : (
          <>
            <span>📊</span>
            Generate Prediction
          </>
        )}
      </button>
    </form>
  );
}
