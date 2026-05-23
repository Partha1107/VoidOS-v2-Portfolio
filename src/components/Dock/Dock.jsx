'use client';

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'motion/react';
import { Children, cloneElement, useEffect, useMemo, useRef, useState } from 'react';

import './Dock.css';

function DockItem({ children, className = '', onClick, mousePosition, spring, distance, magnification, baseItemSize, direction }) {
  const ref = useRef(null);
  const isHovered = useMotionValue(0);

  const mouseDistance = useTransform(mousePosition, val => {
    const rect = ref.current?.getBoundingClientRect() ?? {
      x: 0,
      y: 0,
      width: baseItemSize,
      height: baseItemSize
    };
    if (direction === 'vertical') {
      return val - rect.y - baseItemSize / 2;
    }
    return val - rect.x - baseItemSize / 2;
  });

  const targetSize = useTransform(mouseDistance, [-distance, 0, distance], [baseItemSize, magnification, baseItemSize]);
  const size = useSpring(targetSize, spring);

  return (
    <motion.div
      ref={ref}
      style={{
        width: size,
        height: size
      }}
      onHoverStart={() => isHovered.set(1)}
      onHoverEnd={() => isHovered.set(0)}
      onFocus={() => isHovered.set(1)}
      onBlur={() => isHovered.set(0)}
      onClick={onClick}
      className={`dock-item ${className}`}
      tabIndex={0}
      role="button"
      aria-haspopup="true"
    >
      {Children.map(children, child => cloneElement(child, { isHovered, direction }))}
    </motion.div>
  );
}

function DockLabel({ children, className = '', ...rest }) {
  const { isHovered, direction } = rest;
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const unsubscribe = isHovered.on('change', latest => {
      setIsVisible(latest === 1);
    });
    return () => unsubscribe();
  }, [isHovered]);

  const animationProps = direction === 'vertical' 
    ? { initial: { opacity: 0, x: 10 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: 10 } }
    : { initial: { opacity: 0, y: 0 }, animate: { opacity: 1, y: -10 }, exit: { opacity: 0, y: 0 } };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          {...animationProps}
          transition={{ duration: 0.2 }}
          className={`dock-label ${className}`}
          role="tooltip"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DockIcon({ children, className = '' }) {
  return <div className={`dock-icon ${className}`}>{children}</div>;
}

export default function Dock({
  items,
  className = '',
  spring = { mass: 0.1, stiffness: 150, damping: 12 },
  magnification = 70,
  distance = 200,
  panelHeight = 68,
  dockHeight = 256,
  baseItemSize = 50,
  direction = 'horizontal'
}) {
  const mousePosition = useMotionValue(Infinity);
  const isHovered = useMotionValue(0);

  const maxSize = useMemo(
    () => Math.max(dockHeight, magnification + magnification / 2 + 4),
    [magnification, dockHeight]
  );
  
  const sizeRow = useTransform(isHovered, [0, 1], [panelHeight, maxSize]);
  const animatedSize = useSpring(sizeRow, spring);

  const outerStyle = direction === 'vertical' ? { width: animatedSize, scrollbarWidth: 'none' } : { height: animatedSize, scrollbarWidth: 'none' };
  const panelStyle = direction === 'vertical' ? { width: panelHeight } : { height: panelHeight };

  return (
    <motion.div style={outerStyle} className={`dock-outer ${direction}`}>
      <motion.div
        onMouseMove={({ pageX, pageY }) => {
          isHovered.set(1);
          mousePosition.set(direction === 'vertical' ? pageY : pageX);
        }}
        onMouseLeave={() => {
          isHovered.set(0);
          mousePosition.set(Infinity);
        }}
        className={`dock-panel ${direction} ${className}`}
        style={panelStyle}
        role="toolbar"
        aria-label="Application dock"
      >
        {items.map((item, index) => {
          if (item.type === 'divider') {
            return <div key={`divider-${index}`} className="dock-divider" />;
          }
          return (
            <DockItem
              key={index}
              onClick={item.onClick}
              className={item.className}
              mousePosition={mousePosition}
              spring={spring}
              distance={distance}
              magnification={magnification}
              baseItemSize={baseItemSize}
              direction={direction}
            >
              <DockIcon>{item.icon}</DockIcon>
              <DockLabel>{item.label}</DockLabel>
            </DockItem>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
