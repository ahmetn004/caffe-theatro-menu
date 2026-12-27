import React from 'react';
import { createRoot } from 'react-dom/client';
import Meni from './Meni.jsx';
import { cijene } from './podaci.js';
import './index.css';

createRoot(document.getElementById('root')).render(<Meni {...cijene} />);
