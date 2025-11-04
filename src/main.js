import React, { useState } from 'react';
// Import your component-specific CSS if you created main.css

function MainComponent() {
  // Use state to manage the input value (crucial for React forms)
  const [task, setTask] = useState('');

  const handleAddTask = () => {
    if (task.trim() !== '') {
      // **TODO: In a real app, you would pass 'task' to a parent component function 
      // (via props) to add it to the global list of tasks.**
      console.log('Adding task:', task);
      setTask(''); // Clear the input after adding
    }
  };

  return (
    <div className="input-group">
      <input
        type="text"
        className="task-input"
        placeholder="Enter a task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        // Allows pressing Enter to submit
        onKeyPress={(e) => {
          if (e.key === 'Enter') {
            handleAddTask();
          }
        }}
      />
      <button 
        className="add-button" 
        onClick={handleAddTask}
      >
        ADD TASK
      </button>
    </div>
  );
}

export default MainComponent; // Use a default export