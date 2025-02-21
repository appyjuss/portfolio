"use client";
import React from 'react';
import CanvasWrapper from './components/CanvasWrapper';
import Room from './components/Room';
import Ramp from './components/Ramp';

const AffordancePerceptionUX = () => {
  return (
    <div >
      {/* Experiment Scene */}
      <section id="experiment-scene" >

        <ExperimentScene />
      </section>

    </div>
  );
};

const ExperimentScene = () => {
  return (
    <CanvasWrapper>
      <Room />
      <Ramp />
      {/* Future: Add interactive panels or UI overlays here */}
    </CanvasWrapper>
  );
};

export default AffordancePerceptionUX;
