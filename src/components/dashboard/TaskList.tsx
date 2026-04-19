import React from 'react';
import { Task, User } from '@/lib/mockData';

interface TaskListProps {
  tasks: Task[];
  users: User[];
  activeRole: 'Manager' | 'Worker';
}

export default function TaskList({ tasks, users, activeRole }: TaskListProps) {
  return (
    <div className="task-list glass-panel col-span-2">
      <h3>Recent Activity & Tasks</h3>
      <div className="tasks mt-4">
        {tasks.map(task => {
          const user = users.find(u => u.id === task.assignedTo);
          return (
            <div key={task.id} className="task-item">
              <div className={`task-status-indicator ${task.status.toLowerCase().replace(' ', '-')}`}></div>
              <div className="task-details">
                <div className="task-title">{task.title}</div>
                <div className="task-meta">
                  Assigned to: {user?.name || 'Unknown'} • Priority: {task.priority}
                </div>
              </div>
              <button className="btn-small">
                {activeRole === 'Worker' ? 'Update Status' : 'Manage'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
