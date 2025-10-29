import { Tool } from '@modelcontextprotocol/sdk/types.js';

export const noteTools: Tool[] = [
  {
    name: 'get_notes',
    description: 'Get a list of notes from Pipedrive',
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
        deal_id: {
          type: 'number',
          description: 'Filter by deal ID',
        },
        person_id: {
          type: 'number',
          description: 'Filter by person ID',
        },
        org_id: {
          type: 'number',
          description: 'Filter by organization ID',
        },
        pinned_to_deal_flag: {
          type: 'number',
          enum: [0, 1],
          description: 'Filter by pinned to deal flag',
        },
        pinned_to_person_flag: {
          type: 'number',
          enum: [0, 1],
          description: 'Filter by pinned to person flag',
        },
        pinned_to_organization_flag: {
          type: 'number',
          enum: [0, 1],
          description: 'Filter by pinned to organization flag',
        },
      },
    },
  },
  {
    name: 'get_note',
    description: 'Get a specific note by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Note ID',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'create_note',
    description: 'Create a new note in Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        content: {
          type: 'string',
          description: 'Note content (required)',
        },
        user_id: {
          type: 'number',
          description: 'User ID who creates the note',
        },
        deal_id: {
          type: 'number',
          description: 'Deal ID to attach the note to',
        },
        person_id: {
          type: 'number',
          description: 'Person ID to attach the note to',
        },
        org_id: {
          type: 'number',
          description: 'Organization ID to attach the note to',
        },
        pinned_to_deal_flag: {
          type: 'number',
          enum: [0, 1],
          description: 'Pin note to deal (0: no, 1: yes)',
        },
        pinned_to_person_flag: {
          type: 'number',
          enum: [0, 1],
          description: 'Pin note to person (0: no, 1: yes)',
        },
        pinned_to_organization_flag: {
          type: 'number',
          enum: [0, 1],
          description: 'Pin note to organization (0: no, 1: yes)',
        },
      },
      required: ['content'],
    },
  },
  {
    name: 'update_note',
    description: 'Update an existing note in Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Note ID to update (required)',
        },
        content: {
          type: 'string',
          description: 'Note content',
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
        pinned_to_deal_flag: {
          type: 'number',
          enum: [0, 1],
          description: 'Pin note to deal',
        },
        pinned_to_person_flag: {
          type: 'number',
          enum: [0, 1],
          description: 'Pin note to person',
        },
        pinned_to_organization_flag: {
          type: 'number',
          enum: [0, 1],
          description: 'Pin note to organization',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'delete_note',
    description: 'Delete a note from Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Note ID to delete (required)',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'batch_create_notes',
    description: 'Create multiple notes in a single batch operation',
    inputSchema: {
      type: 'object',
      properties: {
        notes: {
          type: 'array',
          description: 'Array of note objects to create',
          items: {
            type: 'object',
            properties: {
              content: {
                type: 'string',
                description: 'Note content (required)',
              },
              deal_id: {
                type: 'number',
                description: 'Deal ID',
              },
              person_id: {
                type: 'number',
                description: 'Person ID',
              },
            },
            required: ['content'],
          },
        },
      },
      required: ['notes'],
    },
  },
  {
    name: 'batch_update_notes',
    description: 'Update multiple notes in a single batch operation',
    inputSchema: {
      type: 'object',
      properties: {
        notes: {
          type: 'array',
          description: 'Array of note objects to update (each must include id)',
          items: {
            type: 'object',
            properties: {
              id: {
                type: 'number',
                description: 'Note ID (required)',
              },
              content: {
                type: 'string',
                description: 'Note content',
              },
            },
            required: ['id'],
          },
        },
      },
      required: ['notes'],
    },
  },
  {
    name: 'batch_delete_notes',
    description: 'Delete multiple notes in a single batch operation',
    inputSchema: {
      type: 'object',
      properties: {
        ids: {
          type: 'array',
          description: 'Array of note IDs to delete',
          items: {
            type: 'number',
          },
        },
      },
      required: ['ids'],
    },
  },
];