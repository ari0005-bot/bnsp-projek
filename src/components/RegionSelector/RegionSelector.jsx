import React, { useState, useEffect } from 'react';
import { indonesiaProvinces, getCitiesByProvince } from '../../data/indonesiaRegions';
import './RegionSelector.css';

const RegionSelector = ({ onRegionChange, initialProvince = '', initialCity = '', required = false }) => {
  const [selectedProvince, setSelectedProvince] = useState(initialProvince);
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [cities, setCities] = useState([]);
  const [errors, setErrors] = useState({ province: '', city: '' });

  useEffect(() => {
    if (selectedProvince) {
      const provinceCities = getCitiesByProvince(selectedProvince);
      setCities(provinceCities);
      
      // Reset city if it's not in the new province
      if (!provinceCities.includes(selectedCity)) {
        setSelectedCity('');
      }
    } else {
      setCities([]);
      setSelectedCity('');
    }
  }, [selectedProvince, selectedCity]);

  useEffect(() => {
    // Notify parent component of changes
    if (onRegionChange) {
      onRegionChange({
        province: selectedProvince,
        city: selectedCity,
        provinceName: selectedProvince ? indonesiaProvinces.find(p => p.id === selectedProvince)?.name : '',
        isValid: selectedProvince && selectedCity
      });
    }
  }, [selectedProvince, selectedCity, onRegionChange]);

  const handleProvinceChange = (e) => {
    const value = e.target.value;
    setSelectedProvince(value);
    setErrors(prev => ({ ...prev, province: '' }));
  };

  const handleCityChange = (e) => {
    const value = e.target.value;
    setSelectedCity(value);
    setErrors(prev => ({ ...prev, city: '' }));
  };

  const validateFields = () => {
    const newErrors = {};
    
    if (required && !selectedProvince) {
      newErrors.province = 'Provinsi wajib dipilih';
    }
    
    if (required && !selectedCity) {
      newErrors.city = 'Kota/Kabupaten wajib dipilih';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Expose validation function to parent
  React.useImperativeHandle(onRegionChange?.ref, () => ({
    validate: validateFields
  }));

  return (
    <div className="region-selector">
      <div className="form-group">
        <label htmlFor="province">
          Provinsi {required && <span className="required">*</span>}
        </label>
        <select
          id="province"
          value={selectedProvince}
          onChange={handleProvinceChange}
          className={`form-select ${errors.province ? 'error' : ''}`}
          required={required}
        >
          <option value="">Pilih Provinsi</option>
          {indonesiaProvinces.map(province => (
            <option key={province.id} value={province.id}>
              {province.name}
            </option>
          ))}
        </select>
        {errors.province && <span className="error-message">{errors.province}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="city">
          Kota/Kabupaten {required && <span className="required">*</span>}
        </label>
        <select
          id="city"
          value={selectedCity}
          onChange={handleCityChange}
          className={`form-select ${errors.city ? 'error' : ''}`}
          required={required}
          disabled={!selectedProvince}
        >
          <option value="">
            {selectedProvince ? 'Pilih Kota/Kabupaten' : 'Pilih Provinsi Terlebih Dahulu'}
          </option>
          {cities.map((city, index) => (
            <option key={index} value={city}>
              {city}
            </option>
          ))}
        </select>
        {errors.city && <span className="error-message">{errors.city}</span>}
      </div>

      {/* Region Info Display */}
      {selectedProvince && selectedCity && (
        <div className="region-info">
          <div className="info-badge">
            <span className="info-icon">📍</span>
            <span className="info-text">
              {indonesiaProvinces.find(p => p.id === selectedProvince)?.name}, {selectedCity}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default RegionSelector;
