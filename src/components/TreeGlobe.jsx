import React, { useEffect, useRef, useState } from 'react';
import Globe from 'globe.gl';
import './TreeGlobe.css';

const TreeGlobe = ({ trees, onTreeClick }) => {
  const globeEl = useRef();
  const [globeInstance, setGlobeInstance] = useState(null);

  useEffect(() => {
    // Initialize the globe
    const globe = Globe()
      (globeEl.current)
      .globeImageUrl('//unpkg.com/three-globe/example/img/earth-blue-marble.jpg')
      .bumpImageUrl('//unpkg.com/three-globe/example/img/earth-topology.png')
      .backgroundColor('rgba(0,0,0,0)')
      .pointOfView({ altitude: 2.5 })
      .showAtmosphere(true)
      .atmosphereColor('#4CAF50')
      .atmosphereAltitude(0.25);

    // Auto-rotate
    globe.controls().autoRotate = true;
    globe.controls().autoRotateSpeed = 0.5;

    setGlobeInstance(globe);

    // Handle window resize
    const handleResize = () => {
      if (globe) {
        globe.width(window.innerWidth);
        globe.height(window.innerHeight);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (globeInstance && trees) {
      // Update points data
      globeInstance
        .pointsData(trees)
        .pointLat('lat')
        .pointLng('lng')
        .pointColor('color')
        .pointAltitude(0.01)
        .pointRadius(0.5)
        .pointLabel(d => `
          <div style="background: rgba(0,0,0,0.8); padding: 12px; border-radius: 8px; max-width: 250px;">
            <div style="color: #4CAF50; font-weight: bold; font-size: 14px; margin-bottom: 4px;">
              ${d.name}
            </div>
            <div style="color: #ccc; font-style: italic; font-size: 12px; margin-bottom: 8px;">
              ${d.scientificName}
            </div>
            <div style="color: #fff; font-size: 12px;">
              ${d.continent}
            </div>
            <div style="color: #aaa; font-size: 11px; margin-top: 8px;">
              Click for more details
            </div>
          </div>
        `)
        .onPointClick((point) => {
          if (onTreeClick) {
            onTreeClick(point);
          }
          // Zoom to the clicked point
          globeInstance.pointOfView({
            lat: point.lat,
            lng: point.lng,
            altitude: 1.5
          }, 1000);
        })
        .onPointHover(point => {
          globeEl.current.style.cursor = point ? 'pointer' : 'grab';
        });

      // Add rings to points for better visibility
      globeInstance
        .ringsData(trees)
        .ringLat('lat')
        .ringLng('lng')
        .ringColor(() => 'rgba(76, 175, 80, 0.6)')
        .ringMaxRadius(1)
        .ringPropagationSpeed(2)
        .ringRepeatPeriod(2000);
    }
  }, [globeInstance, trees, onTreeClick]);

  return (
    <div className="globe-container">
      <div ref={globeEl} className="globe" />
      <div className="info-panel">
        <div className="info-item">
          <span className="info-icon">🌍</span>
          <span>{trees.length} Species</span>
        </div>
        <div className="info-text">
          Click on markers to explore tree species
        </div>
      </div>
    </div>
  );
};

export default TreeGlobe;
