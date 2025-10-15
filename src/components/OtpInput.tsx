"use client";

import React, { useRef, useState, useEffect } from "react";

interface OtpInputProps {
  digit?: number;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  error?: boolean;
  success?: boolean;
  containerClassName?: string;
  inputClassName?: string;
}

export const OtpInput: React.FC<OtpInputProps> = ({
  digit = 6,
  onChange,
  onComplete,
  error = false,
  success = false,
  containerClassName = "",
  inputClassName = "",
}) => {
  const validDigit = Math.max(1, Math.floor(digit || 6));
  const [values, setValues] = useState<string[]>(Array(validDigit).fill(""));
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputsRef.current[0]?.focus(); // Auto-focus the first input
  }, []);

  useEffect(() => {
    const otpValue = values.join("");
    onChange?.(otpValue);
    if (values.every((v) => v !== "") && onComplete) {
      onComplete(otpValue);
    }
  }, [values, onChange, onComplete]);

  const getAllowedIndices = () => {
    const filledIndices = values
      .map((v, idx) => (v ? idx : null))
      .filter((idx): idx is number => idx !== null); // Get indices of filled boxes
    if (filledIndices.length === 0) {
      return [0]; // If nothing is filled, only the first box is allowed
    }
    const lastFilledIndex = filledIndices[filledIndices.length - 1];
    const nextIndex = lastFilledIndex + 1;
    if (nextIndex < validDigit) {
      return [...filledIndices, nextIndex]; // Include the first empty after the last filled
    }
    return filledIndices; // Only filled indices if no next empty
  };

  const handleChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const newValues = [...values];
    newValues[index] = value.slice(0, 1);
    setValues(newValues); // Update state first

    if (value && index < validDigit - 1) {
      // Use setTimeout to ensure state has updated before focusing
      setTimeout(() => {
        inputsRef.current[index + 1]?.focus();
      }, 0);
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !values[index] && index > 0) {
      const newValues = [...values];
      newValues[index - 1] = "";
      setValues(newValues);
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData("text").slice(0, validDigit);
    const sanitizedText = pastedText.replace(/\D/g, "");
    if (!sanitizedText) return;
    const pastedDigits = sanitizedText.slice(0, validDigit).split("");
    const newValues = [
      ...pastedDigits,
      ...Array(validDigit - pastedDigits.length).fill(""),
    ];
    setValues(newValues); // Update state first

    const lastFilledIndex = Math.min(pastedDigits.length - 1, validDigit - 1);
    // Use setTimeout to ensure state has updated before focusing
    setTimeout(() => {
      inputsRef.current[lastFilledIndex]?.focus();
    }, 0);
  };

  const statusClassName = success
    ? "border-green-500"
    : error
    ? "border-red-500"
    : "border-gray-300";

  return (
    <div
      className={`flex gap-2 justify-center ${containerClassName}`}
      onPaste={handlePaste}
    >
      {values.map((v, i) => (
        <input
          key={i}
          ref={(el) => (inputsRef.current[i] = el)}
          type="text"
          inputMode="numeric"
          pattern="\d*"
          maxLength={1}
          value={v}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onFocus={(e) => {
            const allowedIndices = getAllowedIndices();
            if (!allowedIndices.includes(i)) {
              e.target.blur(); // Blur the current input if not allowed
              const lastAllowedIndex =
                allowedIndices[allowedIndices.length - 1];
              if (lastAllowedIndex !== undefined) {
                inputsRef.current[lastAllowedIndex]?.focus(); // Focus the last allowed index
              }
            }
          }}
          aria-label={`OTP digit ${i + 1} of ${validDigit}`}
          className={`w-10 h-12 text-center border rounded-md text-xl font-medium outline-none focus:ring-2 focus:ring-primary ${statusClassName} ${inputClassName}`}
        />
      ))}
    </div>
  );
};
