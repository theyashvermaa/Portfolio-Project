import React from 'react';
import { SiLeetcode } from 'react-icons/si';

const LeetCodeIcon = ({ className = "w-4 h-4", ...props }) => (
  <SiLeetcode className={className} {...props} />
);

export default LeetCodeIcon;

