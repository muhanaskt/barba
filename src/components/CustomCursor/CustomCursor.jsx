'use client';
import React from 'react';
import { useCustomCursor } from './useCustomCursor';

export default function CustomCursor() {
  const { cursorRef, followerRef } = useCustomCursor();
  return (
    <>
      <div id="cursor" ref={cursorRef} />
      <div id="cursor-follower" ref={followerRef} />
    </>
  );
}
