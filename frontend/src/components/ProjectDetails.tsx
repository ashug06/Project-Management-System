import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, gql } from '@apollo/client';

// 1. Updated Query to include Comments
const GET_PROJECT_DETAILS = gql`
  query GetProjectDetails($id: ID!) {
    projectDetails(id: $id) {
      id
      name
      tasks {
        id
        title
        status
        comments {
          id
          content
          authorEmail
        }
      }
    }
  }
`;

const CREATE_TASK = gql`
  mutation CreateTask($projectId: ID!, $title: String!) {
    createTask(projectId: $projectId, title: $title) {
      task {
        id
        title
        status
        comments { id }
      }
    }
  }
`;

const UPDATE_TASK_STATUS = gql`
  mutation UpdateTaskStatus($taskId: ID!, $status: String!) {
    updateTaskStatus(taskId: $taskId, status: $status) {
      task {
        id
        status
      }
    }
  }
`;

// 2. New Mutation for Comments
const ADD_COMMENT = gql`
  mutation AddComment($taskId: ID!, $content: String!, $authorEmail: String!) {
    addComment(taskId: $taskId, content: $content, authorEmail: $authorEmail) {
      comment {
        id
        content
        authorEmail
      }
    }
  }
`;

export default function ProjectDetails() {
  const { id } = useParams();
  const [newTaskTitle, setNewTaskTitle] = useState("");
  // We track comment inputs for multiple tasks separately
  const [commentInputs, setCommentInputs] = useState<{ [key: string]: string }>({});

  const { loading, error, data, refetch } = useQuery(GET_PROJECT_DETAILS, {
    variables: { id }
  });

  const [createTask] = useMutation(CREATE_TASK, {
    onCompleted: () => {
      setNewTaskTitle("");
      refetch();
    }
  });

  const [updateStatus] = useMutation(UPDATE_TASK_STATUS);
  
  const [addComment] = useMutation(ADD_COMMENT, {
    onCompleted: () => refetch()
  });

  if (loading) return <div className="p-8">Loading tasks...</div>;
  if (error) return <div className="p-8 text-red-600">Error: {error.message}</div>;

  const tasks = data.projectDetails.tasks;
  const todoTasks = tasks.filter((t: any) => t.status === 'TODO');
  const inProgressTasks = tasks.filter((t: any) => t.status === 'IN_PROGRESS');
  const doneTasks = tasks.filter((t: any) => t.status === 'DONE');

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    createTask({ variables: { projectId: id, title: newTaskTitle } });
  };

  const moveTask = (taskId: string, newStatus: string) => {
    updateStatus({ variables: { taskId, status: newStatus } });
  };

  // Handle submitting a comment
  const handleAddComment = (taskId: string) => {
    const content = commentInputs[taskId];
    if (!content?.trim()) return;

    addComment({
      variables: {
        taskId,
        content,
        authorEmail: "user@demo.com" // Hardcoded for this MVP
      }
    });

    // Clear input
    setCommentInputs({ ...commentInputs, [taskId]: "" });
  };

  // Reusable Task Card Component
  const TaskCard = ({ task }: { task: any }) => (
    <div className="bg-white p-4 rounded shadow-sm border border-gray-200 flex flex-col gap-3">
      <div className="flex justify-between items-start">
        <p className="font-medium text-gray-800">{task.title}</p>
      </div>
      
      {/* Status Buttons */}
      <div className="flex gap-2 text-xs">
        {task.status !== 'TODO' && (
          <button onClick={() => moveTask(task.id, "TODO")} className="text-gray-500 hover:bg-gray-100 px-2 py-1 rounded">To Do</button>
        )}
        {task.status !== 'IN_PROGRESS' && (
          <button onClick={() => moveTask(task.id, "IN_PROGRESS")} className="text-blue-600 hover:bg-blue-50 px-2 py-1 rounded">In Progress</button>
        )}
        {task.status !== 'DONE' && (
          <button onClick={() => moveTask(task.id, "DONE")} className="text-green-600 hover:bg-green-50 px-2 py-1 rounded">Done</button>
        )}
      </div>

      {/* Comments Section */}
      <div className="pt-3 border-t border-gray-100 mt-1">
        <div className="space-y-2 mb-3">
          {task.comments.map((comment: any) => (
            <div key={comment.id} className="text-xs bg-gray-50 p-2 rounded">
              <span className="font-bold text-gray-600">{comment.authorEmail.split('@')[0]}:</span> {comment.content}
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="Add comment..." 
            className="flex-1 text-xs border border-gray-200 rounded px-2 py-1"
            value={commentInputs[task.id] || ""}
            onChange={(e) => setCommentInputs({ ...commentInputs, [task.id]: e.target.value })}
            onKeyDown={(e) => e.key === 'Enter' && handleAddComment(task.id)}
          />
          <button 
            onClick={() => handleAddComment(task.id)}
            className="text-xs bg-gray-100 hover:bg-gray-200 px-2 rounded"
          >
            ➤
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <Link to="/" className="text-gray-500 hover:text-blue-600 text-sm mb-2 inline-block">
          &larr; Back to Dashboard
        </Link>
        <div className="flex justify-between items-end">
          <h1 className="text-3xl font-bold text-gray-900">{data.projectDetails.name}</h1>
          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
            {tasks.length} Tasks
          </span>
        </div>
      </div>

      {/* Add Task Form */}
      <form onSubmit={handleAddTask} className="mb-8 bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex gap-4">
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          placeholder="What needs to be done?"
          className="flex-1 border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-blue-500"
        />
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 font-medium">
          Add Task
        </button>
      </form>

      {/* Kanban Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-100 p-4 rounded-xl space-y-3">
          <h2 className="font-bold text-gray-700 mb-2">To Do ({todoTasks.length})</h2>
          {todoTasks.map((task: any) => <TaskCard key={task.id} task={task} />)}
        </div>

        <div className="bg-blue-50 p-4 rounded-xl space-y-3">
          <h2 className="font-bold text-blue-800 mb-2">In Progress ({inProgressTasks.length})</h2>
          {inProgressTasks.map((task: any) => <TaskCard key={task.id} task={task} />)}
        </div>

        <div className="bg-green-50 p-4 rounded-xl space-y-3">
          <h2 className="font-bold text-green-800 mb-2">Done ({doneTasks.length})</h2>
          {doneTasks.map((task: any) => <TaskCard key={task.id} task={task} />)}
        </div>
      </div>
    </div>
  );
}