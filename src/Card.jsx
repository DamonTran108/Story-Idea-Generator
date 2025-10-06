import { useState } from 'react'
import './card_style.css'
import { motion } from "motion/react"
import React from 'react';

const Card = React.forwardRef(({ value, style, ...props }, ref) => {
  return (
    <div className='card_container' >
      <h1 ref={ref} style={style} {...props}> {value}</h1>
    </div>
  );
});

export default Card