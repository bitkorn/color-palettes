import { memo, useState, useCallback, useRef, useEffect } from 'react';
import { Color } from '../../domain/entities/Color';
import type { ColorValidationError } from '../../domain/entities/Color';

interface ColorInputProps {
  label: string;
  color: Color;
  onChange: (color: Color | null) => void;
}

/**
 * ColorInput Komponente
 * Eingabefeld für Hex-Farbcodes mit Validierung und Live-Preview
 * Verwendet uncontrolled Input für bessere Performance beim Tippen
 */
export const ColorInput = memo(function ColorInput({ label, color, onChange }: ColorInputProps) {
  const [error, setError] = useState<ColorValidationError | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const colorValueRef = useRef(color.toHex());

  // Sync mit externem Color nur wenn sich die Farbe wirklich geändert hat
  useEffect(() => {
    const newHex = color.toHex();
    if (colorValueRef.current !== newHex && inputRef.current) {
      colorValueRef.current = newHex;
      inputRef.current.value = newHex;
    }
  }, [color]);

  const validateAndUpdate = useCallback((rawValue: string) => {
    const result = Color.create(rawValue);
    
    if (result.success) {
      setError(null);
      const newHex = result.value.toHex();
      if (newHex !== colorValueRef.current) {
        colorValueRef.current = newHex;
        onChange(result.value);
      }
    } else {
      setError(result.error);
      onChange(null);
    }
  }, [onChange]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    validateAndUpdate(e.target.value);
  };

  const handleColorPickerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value.toUpperCase();
    if (inputRef.current) {
      inputRef.current.value = newValue;
    }
    validateAndUpdate(newValue);
  };

  const getErrorMessage = (err: ColorValidationError): string => {
    switch (err) {
      case 'EMPTY_COLOR':
        return 'Bitte gib eine Farbe ein';
      case 'INVALID_HEX_FORMAT':
        return 'Ungültiges Format. Verwende z.B. #FF5733 oder FF5733';
      default:
        return 'Ungültige Farbe';
    }
  };

  const hexValue = color.toHex();
  const isValid = !error;

  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="flex items-center space-x-2">
        <div 
          className="w-10 h-10 rounded-lg border-2 border-gray-200 shadow-sm flex-shrink-0"
          style={{ backgroundColor: hexValue }}
        />
        <div className="flex-1">
          <input
            ref={inputRef}
            type="text"
            defaultValue={hexValue}
            onChange={handleChange}
            placeholder="#FF5733"
            className={`
              w-full px-3 py-2 border rounded-lg shadow-sm
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
              font-mono
              ${isValid 
                ? 'border-green-300 bg-green-50' 
                : error 
                  ? 'border-red-300 bg-red-50' 
                  : 'border-gray-300'
              }
            `}
          />
        </div>
        <input
          type="color"
          value={hexValue}
          onChange={handleColorPickerChange}
          className="w-10 h-10 rounded-lg cursor-pointer border-0 p-0"
        />
      </div>
      {error && (
        <p className="text-xs text-red-600">
          {getErrorMessage(error)}
        </p>
      )}
    </div>
  );
});