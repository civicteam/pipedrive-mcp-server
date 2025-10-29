import { Tool } from '@modelcontextprotocol/sdk/types.js';

export const activityTools: Tool[] = [
  {
    name: 'get_activities',
    description: 'Get a list of activities from Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        start: {
          type: 'number',
          description: 'Pagination start (default: 0)',
        },
        limit: {
          type: 'number',
          description: 'Number of items to return (default: 100, max: 500)',
        },
        user_id: {
          type: 'number',
          description: 'Filter by user ID',
        },
        filter_id: {
          type: 'number',
          description: 'Predefined filter ID',
        },
        type: {
          type: 'string',
          description: 'Filter by activity type',
        },
        done: {
          type: 'number',
          enum: [0, 1],
          description: 'Filter by completion status (0: not done, 1: done)',
        },
      },
    },
  },
  {
    name: 'get_activity',
    description: 'Get a specific activity by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Activity ID',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'create_activity',
    description: 'Create a new activity in Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        subject: {
          type: 'string',
          description: 'Activity subject (required)',
        },
        type: {
          type: 'string',
          description: 'Activity type: call, meeting, task, deadline, email, lunch (required)',
        },
        due_date: {
          type: 'string',
          description: 'Due date (YYYY-MM-DD)',
        },
        due_time: {
          type: 'string',
          description: 'Due time (HH:MM)',
        },
        duration: {
          type: 'string',
          description: 'Duration (HH:MM)',
        },
        user_id: {
          type: 'number',
          description: 'User ID who will own the activity',
        },
        deal_id: {
          type: 'number',
          description: 'Deal ID associated with the activity',
        },
        person_id: {
          type: 'number',
          description: 'Person ID associated with the activity',
        },
        org_id: {
          type: 'number',
          description: 'Organization ID associated with the activity',
        },
        note: {
          type: 'string',
          description: 'Activity note/description',
        },
        done: {
          type: 'number',
          enum: [0, 1],
          description: 'Completion status (0: not done, 1: done)',
        },
      },
      required: ['subject', 'type'],
    },
  },
  {
    name: 'update_activity',
    description: 'Update an existing activity in Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Activity ID to update (required)',
        },
        subject: {
          type: 'string',
          description: 'Activity subject',
        },
        type: {
          type: 'string',
          description: 'Activity type',
        },
        due_date: {
          type: 'string',
          description: 'Due date (YYYY-MM-DD)',
        },
        due_time: {
          type: 'string',
          description: 'Due time (HH:MM)',
        },
        duration: {
          type: 'string',
          description: 'Duration (HH:MM)',
        },
        deal_id: {
          type: 'number',
          description: 'Deal ID',
        },
        person_id: {
          type: 'number',
          description: 'Person ID',
        },
        org_id: {
          type: 'number',
          description: 'Organization ID',
        },
        note: {
          type: 'string',
          description: 'Activity note',
        },
        done: {
          type: 'number',
          enum: [0, 1],
          description: 'Completion status',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'delete_activity',
    description: 'Delete an activity from Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Activity ID to delete (required)',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'mark_activity_done',
    description: 'Mark an activity as done (convenience method)',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Activity ID to mark as done (required)',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'batch_create_activities',
    description: 'Create multiple activities in a single batch operation',
    inputSchema: {
      type: 'object',
      properties: {
        activities: {
          type: 'array',
          description: 'Array of activity objects to create',
          items: {
            type: 'object',
            properties: {
              subject: {
                type: 'string',
                description: 'Activity subject (required)',
              },
              type: {
                type: 'string',
                description: 'Activity type (required)',
              },
              due_date: {
                type: 'string',
                description: 'Due date',
              },
              deal_id: {
                type: 'number',
                description: 'Deal ID',
              },
            },
            required: ['subject', 'type'],
          },
        },
      },
      required: ['activities'],
    },
  },
  {
    name: 'batch_update_activities',
    description: 'Update multiple activities in a single batch operation',
    inputSchema: {
      type: 'object',
      properties: {
        activities: {
          type: 'array',
          description: 'Array of activity objects to update (each must include id)',
          items: {
            type: 'object',
            properties: {
              id: {
                type: 'number',
                description: 'Activity ID (required)',
              },
              subject: {
                type: 'string',
                description: 'Activity subject',
              },
              done: {
                type: 'number',
                description: 'Completion status',
              },
            },
            required: ['id'],
          },
        },
      },
      required: ['activities'],
    },
  },
  {
    name: 'batch_delete_activities',
    description: 'Delete multiple activities in a single batch operation',
    inputSchema: {
      type: 'object',
      properties: {
        ids: {
          type: 'array',
          description: 'Array of activity IDs to delete',
          items: {
            type: 'number',
          },
        },
      },
      required: ['ids'],
    },
  },
];