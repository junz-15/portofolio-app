'use client';
import PortfolioView from './PortfolioView';
import { Component } from './logic';
import { useLogic } from './useDC';

export default function Portfolio({ initial }) {
  const logic = useLogic(Component, { initial, accent: '#4C7DFF' });
  return <PortfolioView v={logic.renderVals()} />;
}
