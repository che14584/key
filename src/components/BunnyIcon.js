import React from 'react';

/**
 * Cute bunny SVG icon component
 * @param {Object} props
 * @param {number} [props.size=32] - Icon size in px
 * @param {string} [props.color='#FF8DA1'] - Primary bunny color
 * @param {boolean} [props.animated=false] - Whether to show hop animation
 * @param {Object} [props.style] - Additional inline styles
 */
const BunnyIcon = ({ size = 32, color = '#FF8DA1', animated = false, style = {} }) => {
  const animationStyle = animated
    ? {
        animation: 'bunnyHop 2s ease-in-out infinite',
      }
    : {};

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ ...animationStyle, ...style }}
    >
      {/* Left ear */}
      <ellipse cx="22" cy="14" rx="7" ry="14" fill={color} />
      <ellipse cx="22" cy="14" rx="4" ry="10" fill="#FFB8C6" />

      {/* Right ear */}
      <ellipse cx="42" cy="14" rx="7" ry="14" fill={color} />
      <ellipse cx="42" cy="14" rx="4" ry="10" fill="#FFB8C6" />

      {/* Head */}
      <circle cx="32" cy="36" r="18" fill="white" />
      <circle cx="32" cy="36" r="18" stroke={color} strokeWidth="2" />

      {/* Left eye */}
      <circle cx="25" cy="33" r="3" fill="#2D2D2D" />
      <circle cx="26" cy="31.5" r="1" fill="white" />

      {/* Right eye */}
      <circle cx="39" cy="33" r="3" fill="#2D2D2D" />
      <circle cx="40" cy="31.5" r="1" fill="white" />

      {/* Nose */}
      <ellipse cx="32" cy="39" rx="2.5" ry="2" fill={color} />

      {/* Mouth */}
      <path
        d="M29 41 Q32 45 35 41"
        stroke={color}
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />

      {/* Left cheek */}
      <circle cx="21" cy="39" r="3.5" fill="#FFD4DC" opacity="0.6" />

      {/* Right cheek */}
      <circle cx="43" cy="39" r="3.5" fill="#FFD4DC" opacity="0.6" />
    </svg>
  );
};

/**
 * Small decorative bunny paw print
 */
export const BunnyPaw = ({ size = 16, color = '#FFB8C6', style = {} }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={style}
  >
    {/* Main pad */}
    <ellipse cx="12" cy="15" rx="5" ry="4.5" fill={color} />
    {/* Top pads */}
    <circle cx="7" cy="9" r="2.5" fill={color} />
    <circle cx="12" cy="7" r="2.5" fill={color} />
    <circle cx="17" cy="9" r="2.5" fill={color} />
  </svg>
);

/**
 * Tiny bunny face for decorative use
 */
export const BunnyFace = ({ size = 20, style = {} }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={style}
  >
    {/* Ears */}
    <ellipse cx="11" cy="6" rx="3" ry="6" fill="#FF8DA1" />
    <ellipse cx="11" cy="6" rx="1.8" ry="4" fill="#FFB8C6" />
    <ellipse cx="21" cy="6" rx="3" ry="6" fill="#FF8DA1" />
    <ellipse cx="21" cy="6" rx="1.8" ry="4" fill="#FFB8C6" />
    {/* Head */}
    <circle cx="16" cy="18" r="10" fill="white" stroke="#FF8DA1" strokeWidth="1.5" />
    {/* Eyes */}
    <circle cx="12.5" cy="16.5" r="1.5" fill="#2D2D2D" />
    <circle cx="19.5" cy="16.5" r="1.5" fill="#2D2D2D" />
    {/* Nose */}
    <ellipse cx="16" cy="20" rx="1.2" ry="1" fill="#FF8DA1" />
    {/* Cheeks */}
    <circle cx="10" cy="20" r="2" fill="#FFD4DC" opacity="0.5" />
    <circle cx="22" cy="20" r="2" fill="#FFD4DC" opacity="0.5" />
  </svg>
);

export default BunnyIcon;
