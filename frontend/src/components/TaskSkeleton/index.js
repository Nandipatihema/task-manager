import React from 'react';

const TaskSkeleton = () => {
  return (
    <div>
      {[1,2,3].map(i => (
        <div key={i} style={{ background: 'white', padding: '20px', borderRadius: '12px', marginBottom: '15px', animation: 'pulse 1.5s ease-in-out infinite' }}>
          <div style={{ height: '20px', background: '#e0e6ed', borderRadius: '4px', marginBottom: '10px', width: '60%' }}></div>
          <div style={{ height: '15px', background: '#e0e6ed', borderRadius: '4px', width: '90%' }}></div>
        </div>
      ))}
    </div>
  );
};

export default TaskSkeleton;